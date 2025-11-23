import imagePanteleeva from '../assets/img1.png';
import imageMoskvaKino from '../assets/img2.png';
import imageKurakina from '../assets/img3.png';
import imageUsadba from '../assets/img4.png';
import imageRakhmanov from '../assets/img5.png';
import imageRashodny from '../assets/img6.png';

export interface ICard {
    id: number,
    title: string,
    address: string,
    subway: string,
    distance: string,
    rating: number,
    img: string,
    description: string,
    isFavorite: boolean,
    showLinkButton: boolean
};

export type Cards = ICard[];

export const mockCards = [
    {
        id: 1,
        title: 'Доходный дом Пантелеева',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 4.56,
        img: imagePanteleeva,
        description: 'Трехэтажное здание с подвалом и мезонином на Старой Басманной улице было построено в 1874 году. В нем снимали жилье горожане среднего достатка.',
        isFavorite: false,
        showLinkButton: true
    },
    {
        id: 2,
        title: 'Москва в кино',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 3.5,
        img: imageMoskvaKino,
        description: '',
        isFavorite: false,
        showLinkButton: false
    },
    {
        id: 3,
        title: 'Городская усадьба С.Б.Куракина. Главный дом',
        address: 'ул. Проспект забытой Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 5.0,
        img: imageKurakina,
        description: '',
        isFavorite: true,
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
        description: 'Уникальный исторический комплекс памятников XVII—XIX веков, связанный с важнейшими событиями в истории Российского государства. Издревле эта территория была частью сплошных зелёных массивов, окружавших древнюю Москву, и служила для царской охоты. Усадьба расположена на уникальном рукотворном острове, созданном по повелению второго царя из рода Романовых Алексея Михайловича, отца Петра I.',
        isFavorite: false,
        showLinkButton: false
    },
    {
        id: 5,
        title: 'Городская усадьба И.Т. Рахманова, Н.Л. Бухвостова, И еще куча всего интересного',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 2.2,
        img: imageRakhmanov,
        description: '',
        isFavorite: true,
        showLinkButton: true
    },
    {
        id: 6,
        title: 'Расходный дом Пантелеева',
        address: 'ул. Юности, д. 2, стр. 1, ВАО',
        subway: 'Арбатская, 3 мин',
        distance: '3 км от вас',
        rating: 0.56,
        img: imageRashodny,
        description: '',
        isFavorite: false,
        showLinkButton: false
    }
];