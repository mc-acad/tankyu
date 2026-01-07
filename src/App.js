import React from 'react';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';

function App() {
  return (
    <div>
    Hi I am a graduate student and am interested in explainable and interpretable machine learning. I intend to use this project to keep track of some of the things that I read during my academic journey. These pages have not been verified for correctness, and are meant as personal mindmaps for some topics. 
    <BlockMath math="v_\pi(s) = \sum_a \pi(a|s) \sum_{s',r} p(s',r|s,a) [r + \gamma v_\pi(s')]" />

    </div>
  );
}

export default App; 
