import { wedding } from './wedding'

export const ceremony = {
  title: 'Торжественная регистрация',
  place: 'Дворец бракосочетания №\u00a01',
  address: 'Английская набережная, 28',
  time: wedding.timeline.find((t) => t.icon === 'rings')?.time ?? '',
  mapUrl:
    'https://yandex.ru/maps/?text=' +
    encodeURIComponent('Дворец бракосочетания №1, Английская набережная, 28, Санкт-Петербург'),
}

export const banquet = {
  place: '',
  note: 'Место ужина мы ещё выбираем — обязательно сообщим заранее',
  mapUrl: '',
}
