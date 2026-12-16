// Размеры указаны в миллиметрах, скорость подъёма — в единицах из карточки серии.
const models = {
	outside: {
		name: 'Outside',
		use: 'Цеха и склады',
		width: 5000,
		height: 5000,
		speed: '1,5 м/с',
		cycles: 1000000,
		material: 'Термостойкий ПВХ',
		description: 'Для наружных проёмов, через которые часто проезжает техника. Щётки вдоль направляющих закрывают зазоры между полотном и стойками. В полотно можно добавить прозрачные секции, чтобы водитель видел встречный транспорт.',
		photos: [
			['/local/templates/sidplus_v3/images/models/outside-1.webp', 'Оранжевое полотно с прозрачной секцией'],
			['/local/templates/sidplus_v3/images/models/outside-2.webp', 'Два соседних проёма в цехе'],
			['/local/templates/sidplus_v3/images/models/outside-3.webp', 'Ворота с двумя рядами окон на фасаде здания']
		]
	},
	thermo: {
		name: 'Thermo',
		use: 'Холодильные камеры',
		width: 3000,
		height: 6000,
		speed: '1,5 м/с',
		cycles: 1000000,
		material: 'Два слоя ПВХ с утеплителем',
		description: 'Для холодильных и морозильных камер внутри здания. Между слоями ПВХ проложен утеплитель. Полотно быстро опускается за погрузчиком, чтобы в камеру попадало меньше тёплого воздуха. Можно настроить автоматический подъём для сброса наледи.',
		photos: [
			['/local/templates/sidplus_v3/images/models/thermo-1.webp', 'Утеплённые ворота на входе в камеру'],
			['/local/templates/sidplus_v3/images/models/thermo-2.webp', 'Полотно с теплоизоляцией на валу'],
			['/local/templates/sidplus_v3/images/models/thermo-3.webp', 'Привод и направляющая ворот']
		]
	},
	base: {
		name: 'Base',
		use: 'Мойки самообслуживания',
		width: 5000,
		height: 5000,
		speed: '6–7 м/мин',
		cycles: 500000,
		material: 'Влагостойкий ПВХ',
		description: 'Для боксов, где клиент моет машину сам. Полотно выдерживает контакт с водой и моющими средствами. Через прозрачные секции видно, свободен ли бокс. Если ворота должны открываться быстрее, сравните Base с Aqua.',
		photos: [
			['/local/templates/sidplus_v3/images/models/base-1.webp', 'Полотно с несколькими прозрачными секциями'],
			['/local/templates/sidplus_v3/images/models/base-2.webp', 'Въезд на мойку самообслуживания'],
			['/local/templates/sidplus_v3/images/models/base-3.webp', 'Серые ворота с тремя рядами окон']
		]
	},
	aqua: {
		name: 'Aqua',
		use: 'Роботизированные мойки',
		width: 4500,
		height: 4500,
		speed: '1,5 м/с',
		cycles: 1000000,
		material: 'Термостойкий ПВХ',
		description: 'Для автоматических моек с большим потоком машин. Привод подключается к терминалу мойки. Ворота открываются по сигналу оборудования, например после завершения программы мойки.',
		photos: [
			['/local/templates/sidplus_v3/images/models/aqua-1.webp', 'Ряд ворот перед моечными боксами'],
			['/local/templates/sidplus_v3/images/models/aqua-2.webp', 'Вид на ворота через портал автоматической мойки'],
			['/local/templates/sidplus_v3/images/models/aqua-3.webp', 'Смотровые окна со стороны моечного поста']
		]
	},
	strong: {
		name: 'Strong',
		use: 'Широкие проёмы',
		width: 8000,
		height: 10000,
		speed: '1,5 м/с',
		cycles: 1000000,
		material: 'Термостойкий ПВХ',
		description: 'Для широких въездов в производственные здания и паркинги. Усиленные направляющие удерживают полотно при порывах ветра. Если сбоку от проёма мало места, привод можно расположить над воротами.',
		photos: [
			['/local/templates/sidplus_v3/images/models/strong-1.webp', 'Ворота на фасаде промышленного здания'],
			['/local/templates/sidplus_v3/images/models/strong-2.webp', 'Полотно изнутри здания'],
			['/local/templates/sidplus_v3/images/models/strong-3.webp', 'Световые секции по всей ширине проёма']
		]
	},
	hangar: {
		name: 'Hangar',
		use: 'Ангары',
		width: 15000,
		height: 15000,
		speed: '0,2 м/с',
		cycles: 500000,
		material: 'Два слоя ПВХ на металлокаркасе',
		description: 'Для проезда крупной техники в ангарах, на верфях и в сборочных цехах. На ширине от 8 до 15 м проезд остаётся свободным от промежуточных стоек. Для более широких проёмов можно предусмотреть подъёмные стойки.',
		photos: [
			['/local/templates/sidplus_v3/images/models/hangar-1.webp', 'Ворота ангара со стороны цеха'],
			['/local/templates/sidplus_v3/images/models/hangar-2.webp', 'Вид вдоль ворот и боковой направляющей'],
			['/local/templates/sidplus_v3/images/models/hangar-3.webp', 'Полотно на всю ширину проёма']
		]
	}
};
