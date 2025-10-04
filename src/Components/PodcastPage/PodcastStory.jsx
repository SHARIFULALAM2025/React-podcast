import React from 'react'

const PodcastStory = () => {
  return (
    <section className="mt-20 ">
      <div className="bg-[url('./podcast4.png')] md:h-[586px] relative md:bg-cover bg-no-repeat">
        <div className="flex justify-center items-center p-32">
          <div className="space-y-6 text-white">
            <h1 className="text-3xl font-bold">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odio,
              nesciunt.
            </h1>
            <p className="">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mus cras
              lacus tellus morbi viverra suspendisse ornare.<br></br> Sit
              volutpat, volutpat ut netus malesuada enim penatibus non aliquet.
            </p>
            <h2 className="">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maxime,
              excepturi perferendis. Iste dolores vitae doloribus iusto culpa!
              Fugit, laboriosam ex.
            </h2>
          </div>
        </div>
        <div className="absolute left-0 bottom-0">
          <img src="./podcast.png" alt="" className="" />
        </div>
        <div className="bg-[rgba(80,58,231,1)] bottom-0 absolute right-0">
          <img src="./Host9.png" alt="" />
        </div>
      </div>
    </section>
  )
}

export default PodcastStory
