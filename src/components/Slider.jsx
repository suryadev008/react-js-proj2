import Carousel from 'react-bootstrap/Carousel';
import CarouselImage from './CarouselImage';

function Slider() {
    const images = [
        {
            url: 'https://www.lambdatest.com/blog/wp-content/uploads/2023/04/Frame252525252525201.png',
            label: 'React.js',
            description: 'I have 3 yr experiance of React.js '
        },
        {
            url: 'https://cdn.hashnode.com/res/hashnode/image/upload/v1675637255386/f3a9a38b-116d-4b35-8f46-8d8abb78166f.png',
            label: 'Express.js',
            description: 'I have 2 yr experiance of Express.js '
        },
        {
            url: 'https://gnugroup.org/images/nicepage-images/mongodb.png',
            label: 'Mongo DB',
            description: 'I have 2 yr experiance of Mongo DB'
        }
    ];

    return (
        <Carousel>
            {
                images.map((image, index) => (
                    <Carousel.Item key={index}>
                        <CarouselImage imageUrl={image.url} altText={image.label} />
                        <Carousel.Caption>
                            <h3 className=''>{image.label}</h3>
                            <p>{image.description}</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                ))
            }
        </Carousel>
    );
}

export default Slider;