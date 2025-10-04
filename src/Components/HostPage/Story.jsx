import React from 'react';

const Story = () => {
    return (
      <section className="bg-[url('./Host1.png')] bg-cover  relative h-[36.678rem] bg-no-repeat mt-20">
        <div className="flex justify-center items-center pt-24">
          <div className="space-y-8">
            <h1 className="text-white text-3xl">Become The Hero Of Your Own Story</h1>
            <p className="text-white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus cras
              lacus tellus morbi viverra suspendisse ornare. Sit volutpat,
              volutpat ut netus malesuada enim penatibus non aliquet.
            </p>
            <button className="px-6 py-4 border text-white border-[rgba(244,242,255,1)]">
              Contact us
            </button>
          </div>
        </div>
        <div className="bg-[rgba(80,58,231,1)] bottom-0 absolute right-0">
          <img src="./Host9.png" alt="" />
        </div>
      </section>
    )
};

export default Story;