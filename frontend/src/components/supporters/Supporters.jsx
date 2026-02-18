import { useState } from "react";
import "./supporters.css";
import { useSupporters } from "./useSupporters";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import PaginationButtons from "../paginationButtons/PaginationButtons";
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css'

dayjs.extend(relativeTime);

const Supporters = ({ contestantNumber }) => {
  const [currentPage, setCurrentPage] = useState(1);




  // when you change this value, rember to clear laravel's cache in order to fetch accurate data
  const perPage = 12; // when you change this value, rember to clear laravel's cache in order to fetch accurate data
  // when you change this value, rember to clear laravel's cache in order to fetch accurate data



  // const { data, isLoading, error } = useSupporters(
  const { data, isLoading, error } = useSupporters(
    contestantNumber,
    currentPage,
    perPage
  );

  // Safely destructure
  const supporters = data?.data || [];
  const metaData = data || {};

  if (isLoading)
  return (
      <div className="supporters-container">
       <h3 className="supporters-title">Recent Supporters</h3>

    <SkeletonTheme baseColor="#202020" highlightColor="#444">
      <div className="supporters-list">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="supporters-skeleton-wrapper" key={index}>
            <Skeleton height={60} style={{borderRadius: "14px"}} />
          </div>
        ))}
      </div>
    </SkeletonTheme>
  </div>
  );

  




  if (error)
    return (
      <div className="supporters-container">
        <h3 className="supporters-title">Recent Supporters</h3>
        <p className="alert alert-danger">
          Something went wrong. Please try again later.
        </p>
      </div>
    );

  if (!supporters.length)
    return (
      <div className="supporters-container">
        <h3 className="supporters-title">Recent Supporters</h3>
        <p className="no-supporters">No supporters yet. Be the first to vote!</p>
      </div>
    );

  return (
    <div className="supporters-container" id="supporters-section">
      <h3 className="supporters-title">Recent Supporters</h3>

      <div className="supporters-list">
        {supporters.map((supporter, index) => {
          const initials = supporter.fullName
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase();

          const timeAgo = dayjs(supporter.time).fromNow();

          return (
            <div className="single-supporter" key={index}>
              <div className="single-supporter-picture">{initials}</div>

              <div className="supporter-details">
                <p className="single-supporter-name">{supporter.fullName}</p>
                <p className="single-supporter-amount">
                  ₦{Number(supporter.amount).toLocaleString()}
                </p>
              </div>

              <div className="single-supporter-time-duration">{timeAgo}</div>
            </div>
          );
        })}
      </div>

      {metaData?.last_page > 1 && (
        <div className="mt-5">
          <PaginationButtons
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            perPage={perPage}
            metaData={metaData}
          />
        </div>
      )}


      {/* <PaginationButtons
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        perPage={perPage}
        metaData={metaData}
      /> */}
    </div>
  );
};

export default Supporters;



















































// import { useState } from "react";
// import "./supporters.css";
// import { useSupporters } from "./useSupporters";
// import dayjs from "dayjs";
// import relativeTime from "dayjs/plugin/relativeTime";
// import PaginationButtons from "../paginationButtons/PaginationButtons";

// dayjs.extend(relativeTime);

// const Supporters = ({ contestantNumber }) => {
//   const [currentPage, setCurrentPage] = useState(1);
//   const perPage = 1;

//   const { data, isLoading, error } = useSupporters(
//     contestantNumber,
//     currentPage,
//     perPage

//   );

//   const supporters = data?.data || [];
//   const metaData = data || {};

//   if (isLoading)
//     return (
//       <div className="supporters-container">
//         <h3 className="supporters-title">Recent Supporters</h3>
//         <p>Loading supporters...</p>
//       </div>
//     );

//   if (error){
//     console.log("React Query Error:", error);
//     return (
//       <div className="supporters-container">
//         <h3 className="supporters-title">Recent Supporters</h3>
//         <p className="alert alert-danger">
//           Something went wrong. Please try again later.
//         </p>
//       </div>
//     );
//   }

//   if (!supporters.length)
//     return (
//       <div className="supporters-container">
//         <h3 className="supporters-title">Recent Supporters</h3>
//         <p className="no-supporters">
//           No supporters yet. Be the first to vote!
//         </p>
//       </div>
//     );

//   return (
//     <div className="supporters-container">
//       <h3 className="supporters-title">Recent Supporters</h3>

//       <div className="supporters-list">
//         {supporters.map((supporter, index) => {
//           const initials = supporter.fullName
//             .split(" ")
//             .map((n) => n[0])
//             .join("")
//             .toUpperCase();

//           const timeAgo = dayjs(supporter.time).fromNow();

//           return (
//             <div className="single-supporter" key={index}>
//               <div className="single-supporter-picture">
//                 {initials}
//               </div>

//               <div className="supporter-details">
//                 <p className="single-supporter-name">
//                   {supporter.fullName}
//                 </p>
//                 <p className="single-supporter-amount">
//                   ₦{Number(supporter.amount).toLocaleString()}
//                 </p>
//               </div>

//               <div className="single-supporter-time-duration">
//                 {timeAgo}
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       <PaginationButtons
//         currentPage={currentPage}
//         setCurrentPage={setCurrentPage}
//         perPage={metaData.per_page}
//         metaData={metaData}
//       />
//     </div>
//   );
// };

// export default Supporters;












































// import "./supporters.css";
// import { useSupporters } from "./useSupporters";
// import dayjs from "dayjs";
// import relativeTime from "dayjs/plugin/relativeTime";
// import PaginationButtons from "../paginationButtons/PaginationButtons";
// dayjs.extend(relativeTime);

// const Supporters = ({ contestantNumber }) => {
//   const { data: supporters = [], isLoading, error } = useSupporters(contestantNumber);

//     if (isLoading) return <div className="supporters-container">
//         <h3 className="supporters-title">Recent Supporters</h3>
//         <p>Loading supporters...</p>
//     </div>;
//     if (error) return <div className="supporters-container">
//         <h3 className="supporters-title">Recent Supporters</h3>
//         <p className="alert alert-danger">Something went wrong. Please try again later.</p>
//     </div>;

// //   console.log(supporters)

//     // const supporters = [
//     //     {
//     //         fullName: "Test User",
//     //         amount: "1000",
//     //         time: "2hrs ago"

//     //     },{
//     //         fullName: "Test User Test",
//     //         amount: "1000",
//     //         time: "2hrs ago"

//     //     },{
//     //         fullName: "Test User",
//     //         amount: "1000",
//     //         time: "2hrs ago"

//     //     },{
//     //         fullName: "Test User",
//     //         amount: "1000",
//     //         time: "2hrs ago"

//     //     },{
//     //         fullName: "Test User",
//     //         amount: "1000",
//     //         time: "2hrs ago"

//     //     }
//     // ]
//   if (!supporters.length) {
//     return (
//       <div className="supporters-container">
//         <h3 className="supporters-title">Recent Supporters</h3>
//         <p className="no-supporters">No supporters yet. Be the first to vote!</p>
//       </div>
//     );
//   }

//   return (
//     <div className="supporters-container">
//       <h3 className="supporters-title">Recent Supporters</h3>

//       <div className="supporters-list">
//         {supporters.map((supporter, index) => {
//           const initials = supporter.fullName
//             .split(" ")
//             .map((n) => n[0])
//             .join("")
//             .toUpperCase();
//             // console.log(supporter)

//           // Convert Laravel timestamp to "time ago"
//           const timeAgo = dayjs(supporter.time).fromNow();


//           return (
//             <div className="single-supporter" key={index}>
//               <div className="single-supporter-picture">
//                 {initials}
//               </div>

//               <div className="supporter-details">
//                 <p className="single-supporter-name">
//                   {supporter.fullName}
//                 </p>
//                 <p className="single-supporter-amount">
//                   ₦{Number(supporter.amount).toLocaleString()}
//                 </p>
//               </div>

//               <div className="single-supporter-time-duration">
//                 {/* {supporter.time} */}
//                 {timeAgo}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//       <PaginationButtons
//                 currentPage={currentPage}
//                 setCurrentPage={setCurrentPage}
//                 perPage={perPage}
//                 metaData={totalProducts}
//               />
//     </div>
//   );
// };

// export default Supporters;
