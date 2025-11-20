import imagePanteleeva from '../assets/img1.png';
import imageMoskvaKino from '../assets/img2.png';
import imageKurakina from '../assets/img3.png';
import imageUsadba from '../assets/img4.png';
import imageRakhmanov from '../assets/img5.png';
import imageRashodny from '../assets/img6.png';

export interface Card {
    id: number,
    title: string,
    address: string,
    subway: string,
    distance: string,
    rating: number,
    img: string,
    isFavorite: boolean,
    showLinkButton: boolean
};

export type Cards = Card[];

export const mockCards = [
    {
        id: 1,
        title: 'Доходный дом Пантелеева',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 4.56,
        img: imagePanteleeva,
        isFavorite: false,
        showLinkButton: false
    },
    {
        id: 2,
        title: 'Москва в кино',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 3.81,
        img: imageMoskvaKino,
        isFavorite: false,
        showLinkButton: false
    },
    {
        id: 3,
        title: 'Городская усадьба С.Б.Куракина. Главный дом',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 5.0,
        img: imageKurakina,
        isFavorite: false,
        showLinkButton: false
    },
    {
        id: 4,
        title: 'Усадьба в современной Москве',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 4.95,
        img: imageUsadba,
        isFavorite: false,
        showLinkButton: false
    },
    {
        id: 5,
        title: 'Городская усадьба И.Т. Рахманова, Н.Л. Бухвостова, С...',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 2.2,
        img: imageRakhmanov,
        isFavorite: false,
        showLinkButton: false
    },
    {
        id: 6,
        title: 'Расходный дом Пантелеева',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 0.56,
        img: imageRashodny,
        isFavorite: false,
        showLinkButton: false
    }
];