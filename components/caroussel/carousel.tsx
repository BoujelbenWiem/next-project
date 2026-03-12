import './Carousel.scss';
import type { Slide } from '../../modals/Slide';
import { getSlides } from '@/services/slide.service';
import CarouselUI from './carousel-ui';
import Image from 'next/image';

export default async function Caroussel() {
    const slides: Slide[] = await getSlides();
   
    if (!slides || slides.length === 0) {
        return <div>No slides available</div>;
    }
    
    return (
        <>
            <CarouselUI slides={slides} />
            
            <div >
                
                <div className='brands-grid'>
                    {[1, 2, 3, 4, 5].map((num) => (
                        <div key={num} className="brand-item">
                            <Image 
                                src={`/images/brands/brand${num}.png`} 
                                alt={`Brand ${num}`}
                                fill
                                sizes="(max-width: 768px) 120px, 200px"
                                className="brand-image"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}