import React from 'react';

const Team = () => {
    return (
      <div className="mt-10 space-y-6">
        <div className="space-y-6">
          <h4 className="text-[2rem]">A few words about our team</h4>
          <img src="./img9.png" alt="" className="mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-5">
          <div>
            <p className="">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem
              eget condimentum enim libero ultricies amet odio fringilla. Ut
              nibh morbi augue porta aliquet commodo. Fermentum auctor lacus
              eget in ut integer viverra sed. Penatibus tortor consequat,
              habitasse non nisl.
            </p>
          </div>
          <div className="">
            <p className="">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus cras
              lacus tellus morbi viverra suspendisse ornare. Sit volutpat,
              volutpat ut netus malesuada enim penatibus non aliquet.
            </p>
          </div>
        </div>
      </div>
    )
};

export default Team;