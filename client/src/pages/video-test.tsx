export default function VideoTest() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-8">Video Test Page</h1>
      
      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Direct Video Element Test</h2>
          <video 
            controls 
            width="800" 
            height="450"
            onLoadStart={() => console.log('Test video: load started')}
            onLoadedMetadata={() => console.log('Test video: metadata loaded')}
            onLoadedData={() => console.log('Test video: data loaded')}
            onCanPlay={() => console.log('Test video: can play')}
            onError={(e) => {
              console.error('Test video error:', e);
              console.error('Test video error details:', (e.target as HTMLVideoElement)?.error);
            }}
          >
            <source src="/video/crossing-over.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">URL Test</h2>
          <a 
            href="/video/crossing-over.mp4" 
            target="_blank"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded inline-block"
          >
            Open Video URL Directly
          </a>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Fetch Test</h2>
          <button 
            onClick={() => {
              fetch('/video/crossing-over.mp4', { method: 'HEAD' })
                .then(response => {
                  console.log('Fetch test response:', response.status);
                  console.log('Content-Type:', response.headers.get('content-type'));
                  console.log('Content-Length:', response.headers.get('content-length'));
                  console.log('Accept-Ranges:', response.headers.get('accept-ranges'));
                })
                .catch(error => console.error('Fetch test error:', error));
            }}
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
          >
            Test Fetch Request
          </button>
        </div>
      </div>
    </div>
  );
}