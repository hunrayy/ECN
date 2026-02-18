


import { useState } from "react";
import "../supporters/supporters.css";
import { useSupporters } from "./useTop3Supporters";
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css'


const Top3Supporters = ({ contestantNumber }) => {

  const { data, isLoading, error } = useSupporters(contestantNumber);

  // Safely destructure
  const supporters = data || [];
 
  if (isLoading)
  return (
      <div className="supporters-container">
       <h3 className="supporters-title">Top 3 supporters</h3>

    <SkeletonTheme baseColor="#202020" highlightColor="#444">
      <div className="supporters-list">
        {Array.from({ length: 3 }).map((_, index) => (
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
        <h3 className="supporters-title">Top 3 supporters</h3>
        <p className="alert alert-danger">
          Something went wrong. Please try again later.
        </p>
      </div>
    );

  if (!supporters.length)
    return (
      <div className="supporters-container">
        <h3 className="supporters-title">Top 3 supporters</h3>
        <p className="no-supporters">No supporters yet. Be the first to vote!</p>
      </div>
    );

  return (
    <div className="supporters-container" id="supporters-section">
      <h3 className="supporters-title">Top 3 supporters</h3>

      <div className="supporters-list">
        {supporters.map((supporter, index) => {
          const initials = supporter.fullName
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase();


          return (
            <div className="single-supporter" key={index}>
              <div className="single-supporter-picture">{initials}</div>

              <div className="supporter-details">
                <p className="single-supporter-name">{supporter.fullName}</p>
                <p className="single-supporter-amount">
                  ₦{Number(supporter.totalAmount).toLocaleString()}
                </p>
              </div>

              <div className="single-supporter-time-duration">
                {supporter.medal?.toUpperCase() || ''}
              </div>

                {
                   supporter.medal?.toUpperCase() == "GOLD" && 
                    <div className={`modal-crown-wrapper gold-bearer`} style={{position: "absolute", top: "-20px", right: "0", fontSize: "30px"}}>
                    <i className="fa fa-crown"></i>
                    </div>
                }
              
            </div>
          );
        })}
      </div>


      {/* <PaginationButtons
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        perPage={perPage}
        metaData={metaData}
      /> */}
    </div>
  );
};

export default Top3Supporters;











