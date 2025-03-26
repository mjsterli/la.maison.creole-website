import * as React from 'react';
import { createRoot } from "react-dom/client";
import { Box } from '@mui/material';
import BackgroundImage from './views/BackgroundImage';
// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

const App = () => {
  return (
    <Box>
      <BackgroundImage />
    </Box>  );
};

export default App;

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);