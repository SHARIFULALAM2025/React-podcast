import Episode from "../../CommonAboutSection/Episode";
import Meet from "../../CommonAboutSection/Meet";
import PodcastView from "../../CommonAboutSection/PodcastView";
import Sponsor from "../../CommonAboutSection/Sponsor/Sponsor";
import Team from "../../CommonAboutSection/Team";
import Container from "../../Container/Container";

const About = () => {
  return (
    <section>
      <Container>
        <div className="md:flex justify-between items-center space-y-12 p-2">
          <div className="space-y-6">
            <h2 className="text-[3rem] font-semibold">About Finsweet Podcast</h2>
            <p className="text-xl">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
              nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
              erat, sed diam voluptua.
            </p>
            <button className="px-8 py-3 bg-[rgba(80,58,231,1)] text-white font-bold">Subscribe Now!</button>
          </div>
          <div className="bg-[url('./Line.png')] w-[20rem] h-[15rem] md:w-[30rem]  md:h-[30rem] flex justify-center items-center ">
            <img src="./img7.png" alt=""  className=" w-[6rem] h-[10rem] md:w-[10rem] md:h-[16rem] "/>

          </div>
        </div>
        <PodcastView></PodcastView>
        <Team></Team>
        <Meet></Meet>
        <Sponsor></Sponsor>
        <Episode></Episode>
      </Container>
    </section>
  )
};

export default About;