
import React from 'react';

const MvpStatsCard = () => {
    return (
        <div className="min-h-screen flex flex-col lg:flex-row w-full relative bg-black z-20 rounded-t-[3rem] border-t border-white/20 shadow-2xl shadow-black">
            {/* Left Column - Video (Sticky) */}
            <div className="flex w-full lg:w-1/2 h-[50vh] lg:h-screen lg:sticky lg:top-0 items-center justify-start lg:py-10 lg:pr-10 lg:pl-0 border-b lg:border-b-0 lg:border-r border-white/10 bg-black">
                <div className="w-full h-full lg:aspect-[3/2] lg:h-auto rounded-none lg:rounded-[1.5rem] overflow-hidden border-none lg:border lg:border-white/10 shadow-none lg:shadow-2xl relative bg-black/50">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover lg:object-contain"
                    >
                        <source src="/videos/homepage-video-new.mp4" type="video/mp4" />
                    </video>
                </div>
            </div>

            {/* Right Column - Mission Text (Scrollable) */}
            <div className="w-full lg:w-1/2 flex flex-col justify-start p-6 py-12 lg:p-10 lg:py-20 text-left">
                <h2 className="text-3xl lg:text-5xl font-medium text-white mb-12 leading-tight">
                    Build scalable web apps, stunning UI/UX, and complete digital products
                </h2>

                <div className="space-y-16">
                    {/* Competitive Edge */}
                    <div>
                        <h3 className="text-sm font-medium text-zinc-500 mb-6 uppercase tracking-widest">
                            Our Competitive Edge
                        </h3>
                        <div className="grid grid-cols-2">
                            <div className="flex flex-col items-center justify-center p-8 border-r border-b border-white/10">
                                <span className="text-4xl md:text-5xl font-medium text-white mb-2">30%</span>
                                <span className="text-sm text-zinc-500 text-center">Faster turnaround</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-8 border-b border-white/10">
                                <span className="text-4xl md:text-5xl font-medium text-white mb-2">20-40%</span>
                                <span className="text-sm text-zinc-500 text-center">Lower pricing</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-8 border-r border-white/10">
                                <span className="text-4xl md:text-5xl font-medium text-white mb-2">90%+</span>
                                <span className="text-sm text-zinc-500 text-center">On-time delivery</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-8">
                                <span className="text-4xl md:text-5xl font-medium text-white mb-2">6</span>
                                <span className="text-sm text-zinc-500 text-center">Global Markets</span>
                            </div>
                        </div>
                    </div>

                    {/* Client Success */}
                    <div>
                        <h3 className="text-sm font-medium text-zinc-500 mb-6 uppercase tracking-widest">
                            Client Success
                        </h3>
                        <div className="grid grid-cols-2">
                            <div className="flex flex-col items-center justify-center p-8 border-r border-b border-white/10">
                                <span className="text-4xl md:text-5xl font-medium text-white mb-2">$85k+</span>
                                <span className="text-sm text-zinc-500 text-center">Avg. project value</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-8 border-b border-white/10">
                                <span className="text-4xl md:text-5xl font-medium text-white mb-2">10-20</span>
                                <span className="text-sm text-zinc-500 text-center">Screens per app</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-8 border-r border-white/10">
                                <span className="text-4xl md:text-5xl font-medium text-white mb-2">3-48w</span>
                                <span className="text-sm text-zinc-500 text-center">Project timeline</span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-8">
                                <span className="text-4xl md:text-5xl font-medium text-white mb-2">4.9/5</span>
                                <span className="text-sm text-zinc-500 text-center">Client satisfaction</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MvpStatsCard;
