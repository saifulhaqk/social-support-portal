
import { createBrowserRouter } from 'react-router-dom';
import Wizard from './pages/Wizard';
import Step1 from './pages/Step1';
import Step2 from './pages/Step2';
import Step3 from './pages/Step3';
import ReviewSubmit from './pages/ReviewSubmit';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Wizard />,
    children: [
      { index: true, element: <Step1 /> },
      { path: 'step-2', element: <Step2 /> },
      { path: 'step-3', element: <Step3 /> },
      { path: 'review', element: <ReviewSubmit /> }
    ]
  }
]);

export default router;
