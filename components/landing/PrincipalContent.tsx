

export const PrincipalContent = () => {
  return (
    <div className="bg-[#17494c]">
        <main className="flex gap-20 justify-between items-center  py-20 text-white max-w-4xl mx-auto">
            <h2 className="text-7xl w-1/2 font-bold leading-[1.2]">
                <span className="text-[#cc9fb6]">Champion</span> <br /> 
                <span className="text-[#fed6aa]">of </span>  
                <span className="text-[#00a655] border-b-4 border-white">customer</span> <br />
                <span className="text-[#31aabd] border-b-4 border-white">service</span>
            </h2>
            <div className="w-1/2 pl-15">
                <div className="mb-6">
                    <p>
                        Zendesk makes customer service better. We build software to meet customer needs, set your team up for success, and keep your business in sync.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button className="bg-[#e4f0d3] text-[#03363e] font-bold py-1 px-3">Free Trial</button>
                    <button className="border-2 font-bold py-1 px-3">View demo</button>
                </div>
            </div>
        </main>
    </div>
  )
}