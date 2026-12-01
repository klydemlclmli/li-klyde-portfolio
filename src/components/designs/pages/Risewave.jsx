import { useEffect } from 'react';
import DesignPageInfo from './DesignPageInfo';
import { lazyLoader } from '../../../scripts/LazyLoader';

export default function CoreMockups() {

  useEffect(() => {
    window.scrollTo(0, 0);
    lazyLoader();
  }, []);

  return (
    <div className='project-page'>
      {/* Top part */}
      <DesignPageInfo
        designRef = 'risewave'
        title = 'Risewave'
        tool = 'Figma'
        year = '2023'
        btnText = 'VIEW PROTOTYPE'
        link = 'https://www.figma.com/proto/eXH9e52YCb4QhVZKyUtn75/Li_Klyde_RisewaveTemplate--Copy-?node-id=2531-376&p=f&t=AC8mT3aDeyJ9uwp7-0&scaling=scale-down-width&content-scaling=fixed&page-id=2531%3A132&starting-point-node-id=2531%3A376&show-proto-sidebar=1'
        description = 'A web design for a client, Risewave, during my internship at Syntactics, Inc.'
      />

      {/* Images */}
      <div className='images-grp'>
        <img lazyPic="/images/designs/risewave/1.webp" alt="designPage_image" className='project-img lazyMe xl:self-end'/>
        <img lazyPic="/images/designs/risewave/2.webp" alt="designPage_image" className='project-img lazyMe'/>
        <img lazyPic="/images/designs/risewave/3.webp" alt="designPage_image" className='project-img lazyMe xl:self-end'/>
        <img lazyPic="/images/designs/risewave/4.webp" alt="designPage_image" className='project-img lazyMe'/>
        <img lazyPic="/images/designs/risewave/5.webp" alt="designPage_image" className='project-img lazyMe xl:self-end'/>
        <img lazyPic="/images/designs/risewave/6.webp" alt="designPage_image" className='project-img lazyMe'/>
      </div>
    </div>
  )
}
