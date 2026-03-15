// import React from 'react';

// const VideoSection = ({ children, videoSrc, overlay = true }) => {
//   return (
//     <div style={{ position: 'relative', overflow: 'hidden' }}>
//       <video
//         autoPlay
//         loop
//         muted
//         playsInline
//         style={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           width: '100%',
//           height: '100%',
//           objectFit: 'cover',
//           filter: 'brightness(0.4)'
//         }}
//       >
//         <source src={videoSrc} type="video/mp4" />
//       </video>
      
//       {overlay && (
//         <div style={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           width: '100%',
//           height: '100%',
//           background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 100%)'
//         }}></div>
//       )}
      
//       <div style={{ position: 'relative', zIndex: 1 }}>
//         {children}
//       </div>
//     </div>
//   );
// };

// export default VideoSection;