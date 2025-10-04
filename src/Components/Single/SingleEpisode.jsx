import React from 'react';
import Container from '../Container/Container';
import Text from './Text';
import Episode from '../CommonAboutSection/Episode';


const SingleEpisode = () => {
    return (
      <Container>
        <section className="mt-20">
          <div className="md:flex justify-between">
            <div className="">
              <img src="./man5.png" alt="" />
            </div>
            <div className=" space-y-4">
              <h1 className="">Business</h1>
              <h2 className="">
                Ep 2: Getting the first 100 customers for your business
              </h2>
              <h3 className="">
                Apparently we had reached a great height in the atmosphere, for
                the sky was a dead black, <br></br>and the stars had ceased to
                twinkle. By the same illusion which lifts the horizon
              </h3>
              <button className="px-24 py-5 bg-sky-500">
                Listen now <span>53:32</span>
              </button>
            </div>
          </div>
        </section>
        <Text></Text>
          <Episode></Episode>
      </Container>
    )
};

export default SingleEpisode;