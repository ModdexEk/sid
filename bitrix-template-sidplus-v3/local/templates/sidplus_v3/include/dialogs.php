
<dialog id="detail" aria-labelledby="detail-title">
		<button type="button" class="dialog-close" aria-label="Закрыть" autofocus>
			<svg class="line-icon" aria-hidden="true"><use href="#close"/></svg>
		</button>
		<div class="detail-body">
			<div class="gallery">
				<div class="gallery-main">
					<img width="1080" height="810" alt="">
				</div>
				<div class="thumbnails" role="group" aria-label="Фотографии ворот"></div>
			</div>
			<div class="detail-copy">
				<h2 id="detail-title"></h2>
				<div class="model-options" role="group" aria-label="Серия ворот" hidden></div>
				<p class="model-description"></p>
				<dl class="model-specs"></dl>
				<a class="button primary" href="#request">Запросить расчёт</a>
			</div>
		</div>
	</dialog>

	<dialog id="comparison" aria-labelledby="comparison-title">
		<button type="button" class="dialog-close" aria-label="Закрыть" autofocus>
			<svg class="line-icon" aria-hidden="true"><use href="#close"/></svg>
		</button>
		<h2 id="comparison-title">Сравнение серий</h2>
		<p>Для каждой серии указаны предельные размеры проёма. Окончательную комплектацию согласуем после замера.</p>
		<table>
			<thead>
				<tr>
					<th scope="col">Серия SHTROMAT</th>
					<th scope="col">Применение</th>
					<th scope="col">Ширина</th>
					<th scope="col">Высота</th>
					<th scope="col">Подъём</th>
					<th scope="col">Ресурс, циклов</th>
					<th scope="col" class="visually-hidden">Выбрать</th>
				</tr>
			</thead>
			<tbody></tbody>
		</table>
		<p class="comparison-note">Для Hangar указана ширина без промежуточных стоек. У Base скорость подъёма 6–7 м/мин, это примерно 0,1 м/с.</p>
	</dialog>

	<dialog id="guide" aria-labelledby="guide-title">
		<button type="button" class="dialog-close" aria-label="Закрыть" autofocus>
			<svg class="line-icon" aria-hidden="true"><use href="#close"/></svg>
		</button>
		<div class="print-head">
			<img width="144" height="35" src="/local/templates/sidplus_v3/images/logo-sidplus-print.svg" alt="SIDPLUS">
			<span>Дата замера ____________________</span>
		</div>
		<h2 id="guide-title">Как замерить проём</h2>
		<p>Смотрите на проём изнутри помещения. Укажите известные размеры в миллиметрах. Для предварительного расчёта достаточно ширины и высоты.</p>
		<div class="print-fields"><span>Объект</span><span>№ проёма</span></div>
		<form method="dialog" class="guide-form">
			<div class="measurement">
				<div class="drawing-area">
					<svg class="opening" role="img" aria-label="Вид на проём. B — ширина, H — высота, h — запас сверху, L и R — слева и справа." viewBox="0 0 540 348">
						<use href="#opening"/>
					</svg>
					<img class="print-drawing" src="/local/templates/sidplus_v3/images/measurement-drawing.svg" alt="" width="540" height="348">
				</div>
				<div class="measurement-fields">
					<label>
						<b>B</b><span>Ширина<small>Между левым и правым откосами</small></span>
						<input type="text" name="width" inputmode="numeric" placeholder="мм" maxlength="8" aria-label="Ширина, мм">
					</label>
					<label>
						<b>H</b><span>Высота<small>От готового пола до верха проёма</small></span>
						<input type="text" name="height" inputmode="numeric" placeholder="мм" maxlength="8" aria-label="Высота, мм">
					</label>
					<label>
						<b>h</b><span>Над проёмом<small>До потолка или ближайшей балки</small></span>
						<input type="text" name="top" inputmode="numeric" placeholder="мм" maxlength="8" aria-label="Над проёмом, мм">
					</label>
					<label>
						<b>L</b><span>Слева<small>От проёма до стены или трубы</small></span>
						<input type="text" name="left" inputmode="numeric" placeholder="мм" maxlength="8" aria-label="Слева, мм">
					</label>
					<label>
						<b>R</b><span>Справа<small>От проёма до стены или трубы</small></span>
						<input type="text" name="right" inputmode="numeric" placeholder="мм" maxlength="8" aria-label="Справа, мм">
					</label>
				</div>
			</div>
			<div class="guide-actions">
				<button type="submit" class="button primary">Перенести в заявку</button>
				<button type="button" class="text-action print">Распечатать бланк</button>
			</div>
			<div class="print-note">
				<div class="print-fields"><span>Контактное лицо</span><span>Телефон</span></div>
				<p>Для расчёта пришлите бланк и фотографию проёма на <strong>bsvorota@mail.ru</strong>.</p>
				<p>Если нужна помощь с замерами, позвоните нам по номеру <strong>8 800 700-77-59</strong>.</p>
			</div>
		</form>
	</dialog>

	<dialog id="letter" aria-labelledby="letter-title">
		<button type="button" class="dialog-close" aria-label="Закрыть" autofocus>
			<svg class="line-icon" aria-hidden="true"><use href="#close"/></svg>
		</button>
		<h2 id="letter-title">Проверьте заявку</h2>
		<p>Откройте письмо в почтовом приложении, при желании добавьте фотографию проёма и нажмите «Отправить».</p>
		<p class="recipient">Кому &nbsp; <strong>bsvorota@mail.ru</strong></p>
		<textarea rows="9" readonly aria-label="Текст заявки"></textarea>
		<div class="letter-actions">
			<a class="button primary" id="compose">Открыть почту</a>
			<button class="button" type="button" id="copy">Скопировать текст</button>
		</div>
		<p role="status"></p>
		<button class="text-action edit" type="button">Вернуться к редактированию</button>
	</dialog>

