import React, { use } from 'react';
import Container from '../../Container/Container';
import PodcastBanner from '../../PodcastPage/PodcastBanner';
import Episode from '../../CommonAboutSection/Episode';
import PodcastStory from '../../PodcastPage/PodcastStory';
import Category from '../../PodcastPage/Category';

const Podcast = ({ handelPodcast }) => {
  const PodcastData = use(handelPodcast)
  console.log(PodcastData.length)

  return (
    <div>
      <Container>
        <PodcastBanner></PodcastBanner>
        <Episode></Episode>
        <PodcastStory></PodcastStory>
        <Category PodcastData={PodcastData}></Category>
      </Container>
    </div>
  )
}

export default Podcast;