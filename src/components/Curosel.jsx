import React from "react";
import "@ui-sdk/web/carousel";

import hotel1 from "../assets/hotel1.png";
import hotel2 from "../assets/hotel2.png";
import hotel3 from "../assets/hotel3.png";

const Curosel = () => {
  return (
    <ui-carousel aria-label="Hotel carousel" className="relative block">
      <ui-carousel-viewport className="h-auto w-full overflow-hidden">

        {/* booking bar */}

        <div className="absolute bottom -12 "></div>
        <ui-carousel-content className="flex h-full">
          {/* Background Image 1 */}
          <ui-carousel-item className="h-full min-w-0 shrink-0 basis-full">
            <img
              src={hotel1}
              alt="Luxury hotel 1"
              className="h-full w-full object-cover object-center"
            />
          </ui-carousel-item>

          {/* Background Image 2 */}
          <ui-carousel-item className="h-full min-w-0 shrink-0 basis-full">
            <img
              src={hotel2}
              alt="Luxury hotel 2"
              className="h-full w-full object-cover object-center"
            />
          </ui-carousel-item>

          {/* Background Image 3 */}
          <ui-carousel-item className="h-full min-w-0 shrink-0 basis-full">
            <img
              src={hotel3}
              alt="Luxury hotel 3"
              className="h-full w-full object-cover object-center"
            />
          </ui-carousel-item>
        </ui-carousel-content>
      </ui-carousel-viewport>

 {/* Previous Button */}
<ui-carousel-previous>
  <button
    type="button"
    className="absolute left-5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/50 px-5 py-3 text-white hover:bg-[#B89A66]"
  >
    Previous
  </button>
</ui-carousel-previous>

{/* Next Button */}
<ui-carousel-next>
  <button
    type="button"
    className="absolute right-5 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/50 px-5 py-3 text-white hover:bg-[#B89A66]"
  >
    Next
  </button>
</ui-carousel-next>
     
     
    </ui-carousel>
  );
};

export default Curosel;
