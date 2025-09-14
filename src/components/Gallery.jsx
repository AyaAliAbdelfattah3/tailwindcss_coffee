import React from 'react'

const Gallery = () => {
     const Images = [
        { id: 1, img: "https://abdulrhman-liart.vercel.app/assets/gallery-1-C6kI426W.jpg" },
        { id: 2, img: "https://abdulrhman-liart.vercel.app/assets/gallery-2-BDAle6YK.jpg" },
        { id: 3, img: "https://abdulrhman-liart.vercel.app/assets/gallery-3-D8D0kJLk.jpg" },
        { id: 4, img: "https://abdulrhman-liart.vercel.app/assets/gallery-4-C4TaCsGh.jpg" },
        { id: 5, img: "https://abdulrhman-liart.vercel.app/assets/gallery-5-CkpF2mmx.jpg" },
        { id: 6, img: "https://abdulrhman-liart.vercel.app/assets/gallery-6-CCNWiyJy.jpg" },
    ];
  return (
        <div className="py-10 bg-[#3F181C]">
            {/* العنوان */}
            <div className="flex flex-col items-center text-center font-bold capitalize text-3xl mb-10">
                <h1 className="text-white">Gallery</h1>
                <div className="bg-orange-400 w-[100px] h-[2px] mt-3"></div>
            </div>

            {/* الصور */}
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-3 gap-8">
                {Images.map((img) => (
                    <div key={img.id} className="overflow-hidden rounded-lg shadow-md">
                        <img
                            src={img.img}
                            alt=''
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery
