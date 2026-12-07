import { useEffect } from 'react';
import DesignPageInfo from './DesignPageInfo';
import { lazyLoader } from '../../../scripts/LazyLoader';

export default function SyntacticsExamRevised() {

  useEffect(() => {
    window.scrollTo(0, 0);
    lazyLoader();
  }, []);

  return (
    <div className='project-page'>
      {/* Top part */}
      <DesignPageInfo
        designRef = 'revised'
        title = 'Syntactics’ Revamp Online Examination (Revised)'
        tool = 'Figma'
        year = '2023'
        btnText = 'VIEW PROTOTYPE'
        link = 'https://www.figma.com/proto/eFcaWCFjMzYzsMyp1YnU5j/Li_OnlineExam_Design_REVISED--Copy-?node-id=72-2461&p=f&t=w5uCcTkY9EwyVuO7-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=72%3A2461&show-proto-sidebar=1'
        description = 'A revised version of the revamped online examination website design for Syntactics, Inc.'
      />

      {/* Images */}
      <div className='images-grp'>
        <img lazyPic="/images/designs/syntactics-exam-revised/1.webp" alt="designPage_image" className='project-img lazyMe xl:self-end'/>
        <img lazyPic="/images/designs/syntactics-exam-revised/2.webp" alt="designPage_image" className='project-img lazyMe'/>
        <img lazyPic="/images/designs/syntactics-exam-revised/3.webp" alt="designPage_image" className='project-img lazyMe xl:self-end'/>
        <img lazyPic="/images/designs/syntactics-exam-revised/4.webp" alt="designPage_image" className='project-img lazyMe'/>
        <img lazyPic="/images/designs/syntactics-exam-revised/5.webp" alt="designPage_image" className='project-img lazyMe xl:self-end'/>
        <img lazyPic="/images/designs/syntactics-exam-revised/6.webp" alt="designPage_image" className='project-img lazyMe'/>
      </div>
    </div>
  )
}
