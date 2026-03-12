'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Slide } from "../../modals/Slide";
import Image from "next/image";
import './Carousel.scss';


export default function CarouselUI({ slides}: { slides: Slide[] }) {
    const router = useRouter();
     const [currrentIndex, setCurrentIndex] = useState(0);
      const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    }
    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }

    const currentSlide = slides[currrentIndex];
    return (
        <div className="carousel-container">
         <button className='prev' onClick={prevSlide}>&#10094;</button>
            <div className="slide" onClick={() => router.push("/")}>
                <Image src={`/images/slides/${currentSlide.image}`} alt={currentSlide.title} fill  sizes="100vw" style={{ objectFit: 'contain'}}  priority={currrentIndex === 0} loading={currrentIndex === 0 ? 'eager' : 'lazy'} />
                <div className="overlay">
                    <h2>{currentSlide.title}</h2>
                    <p>{currentSlide.subtitle}</p>
                </div>
            </div>
            <button className='next' onClick={nextSlide}>&#10095;</button>
            </div>
    );
}