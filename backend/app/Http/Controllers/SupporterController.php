<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Vote;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Cache;

class SupporterController extends Controller
{
    public function getAllSupporters(Request $request)
    {
        try {
            // 1️⃣ Validate input
            $validator = Validator::make($request->all(), [
                'contestantNumber' => 'required|integer|min:1',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'code' => 'validation_error',
                    'message' => $validator->errors()->first(),
                ]);
            }

            $contestantNumber = $request->query('contestantNumber');
            $page = $request->query('page', 1); // default 1
            $perPage = $request->query('perPage', 12); // default 12

            $version = Cache::get("supporters_version_{$contestantNumber}", 1);

            $cacheKey = "supporters_for_contestant_number_{$contestantNumber}_v{$version}_page_{$page}";

            $supporters = Cache::remember($cacheKey, now()->addDays(1), function () use ($contestantNumber, $page, $perPage) {
                $supporters = Vote::where('contestant_number', $contestantNumber)
                    ->select('voter_fullname', 'amount', 'created_at')
                    ->orderBy('created_at', 'desc')
                    ->paginate($perPage, ['*'], 'page', $page);

                $supporters->getCollection()->transform(function ($supporter) {
                    return [
                        'fullName' => $supporter->voter_fullname,
                        'amount' => $supporter->amount / 100,
                        'time' => $supporter->created_at,
                    ];
                });

                return $supporters;
            });


            // 4️⃣ Return raw timestamps — React will handle "time ago"
            return response()->json([
                'code' => 'success',
                'message' => 'Supporters fetched successfully',
                'data' => $supporters,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'code' => 'server_error',
                'message' => 'Something went wrong. Please try again later.',
                'error' => $e->getMessage()
            ]);
        }
    }


    public function getTop3Supporters(Request $request)
    {
        // 1️⃣ Validate input
        $validator = Validator::make($request->all(), [
            'contestantNumber' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'code' => 'validation_error',
                'message' => $validator->errors()->first(),
            ]);
        }

        $contestantNumber = $request->query('contestantNumber');

        try {
            // 2️⃣ Simple cache key
            $cacheKey = "top_3_supporters_for_contestant_number_{$contestantNumber}";

            $leaderboard = Cache::remember($cacheKey, now()->addHours(24), function () use ($contestantNumber) {

                // 3️⃣ Fetch all supporters totals grouped by voter_email
                $supporterTotals = Vote::where('contestant_number', $contestantNumber)
                    ->selectRaw('voter_fullname, voter_email, SUM(amount) as total_amount')
                    ->groupBy('voter_fullname', 'voter_email')
                    ->orderByDesc('total_amount') // primary sort: total amount
                    ->orderBy('voter_fullname', 'asc') // secondary sort: name alphabetically
                    ->get();

                if ($supporterTotals->isEmpty()) {
                    return [];
                }

                // 4️⃣ Get top 3 distinct totals for medals
                $topTotals = $supporterTotals->pluck('total_amount')->unique()->take(3);

                // 5️⃣ Map totals to medals
                $medals = ['gold', 'silver', 'bronze'];
                $rankMap = [];
                foreach ($topTotals->values() as $i => $total) {
                    $rankMap[$total] = $medals[$i] ?? null;
                }

                // 6️⃣ Keep only supporters in top 3 totals, sorted alphabetically within same total, and attach medals
                $leaderboard = $supporterTotals
                    ->filter(fn($s) => $topTotals->contains($s->total_amount))
                    ->map(fn($s) => [
                        'fullName' => $s->voter_fullname,
                        'email' => $s->voter_email,
                        'totalAmount' => $s->total_amount / 100, // Kobo → Naira
                        'medal' => $rankMap[$s->total_amount] ?? null,
                    ])
                    ->values()
                    ->toArray();

                return $leaderboard;
            });

            return response()->json([
                'code' => 'success',
                'message' => 'Top supporters leaderboard fetched successfully',
                'data' => $leaderboard,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'code' => 'server_error',
                'message' => 'Something went wrong. Please try again later.',
                'error' => $e->getMessage()
            ]);
        }
    }


}




