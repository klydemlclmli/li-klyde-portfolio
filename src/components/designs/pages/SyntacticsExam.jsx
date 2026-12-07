import { useEffect } from 'react';
import DesignPageInfo from './DesignPageInfo';
import { lazyLoader } from '../../../scripts/LazyLoader';

export default function SyntacticsExam() {

  useEffect(() => {
    window.scrollTo(0, 0);
    lazyLoader();
  }, []);

  return (
    <div className='project-page'>
      {/* Top part */}
      <DesignPageInfo
        designRef = 'exam'
        title = 'Syntactics’ Revamp Online Examination'
        tool = 'Figma'
        year = '2023'
        btnText = 'VIEW PROTOTYPE'
        link = 'https://www.figma.com/proto/IoTkkyDfH3xT8hOxJppueA/Li_OnlineExam_Design_REVISED_V1--Copy-?node-id=72-2461&p=f&t=9CC5B3w2qkyNZAuO-0&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=72%3A2461&show-proto-sidebar=1'
        description = 'A revamped design for the online examination website for my internship company, Syntactics, Inc.'
      />

      {/* Images */}
      <div className='images-grp'>
        <img lazyPic="/images/designs/syntactics-exam/1.webp" alt="designPage_image" className='project-img lazyMe xl:self-end'/>
        <img lazyPic="/images/designs/syntactics-exam/2.webp" alt="designPage_image" className='project-img lazyMe'/>
        <img lazyPic="/images/designs/syntactics-exam/3.webp" alt="designPage_image" className='project-img lazyMe xl:self-end'/>
        <img lazyPic="/images/designs/syntactics-exam/4.webp" alt="designPage_image" className='project-img lazyMe'/>
        <img lazyPic="/images/designs/syntactics-exam/5.webp" alt="designPage_image" className='project-img lazyMe xl:self-end'/>
        <img lazyPic="/images/designs/syntactics-exam/6.webp" alt="designPage_image" className='project-img lazyMe'/>
      </div>
    </div>
  )
}
