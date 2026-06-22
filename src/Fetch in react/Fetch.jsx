const Fetch = () => {
  const fetchData = async () => {
    try {
      const response = await fetch('https://picsum.photos/v2/list');
      await response.json();
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  return (
    <>
    <button onClick={fetchData} className='bg-amber-400 hover:bg-amber-400 rounded-2xl py-4 px-6'>get your data</button>

    <div className='h-40 w-auto'>
        
    </div>
    </>
  )
}

export default Fetch