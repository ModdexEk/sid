<section class="contact section" id="contact" aria-labelledby="contact-title">
			<div class="wrap contact-layout">
				<div class="contact-copy">
					<h2 id="contact-title">Контакты</h2>
					<p>Позвоните нам или подготовьте заявку на расчёт. Чертёж или фото проёма можно приложить к письму.</p>
					<address>
						<a class="main-phone" href="tel:+78007007759">8 800 700-77-59</a>
						<p>Звонок по России бесплатный</p>
						<a href="tel:+79022561994">+7 902 256-19-94</a>
						<a class="mail" href="mailto:bsvorota@mail.ru">bsvorota@mail.ru</a>
						<p>Екатеринбург, ул. Марата, 17, офис 406</p>
						<p>Пн–пт с 9:00 до 18:00 по местному времени</p>
						<a class="map-link" href="https://yandex.ru/maps/?text=Екатеринбург%2C%20улица%20Марата%2C%2017" target="_blank" rel="noopener noreferrer">Показать на карте <svg class="arrow" aria-hidden="true"><use href="#arrow"/></svg></a>
					</address>
				</div>
				<form id="request" method="dialog" tabindex="-1" aria-labelledby="form-title">
					<h3 id="form-title">Заявка на расчёт</h3>
					<div class="form-pair">
						<label>Ваше имя
							<input type="text" name="name" autocomplete="given-name" required maxlength="80" placeholder="Как к вам обращаться?">
						</label>
						<label>Телефон
							<input type="tel" name="phone" autocomplete="tel" required maxlength="24" placeholder="+7 (___) ___-__-__">
						</label>
					</div>
					<div class="form-pair">
						<label>Серия ворот
							<select name="model">
								<option value="">Нужна помощь с выбором</option>
							</select>
						</label>
						<label>Город
							<input type="text" name="city" autocomplete="address-level2" maxlength="80" placeholder="Где находится объект?">
						</label>
					</div>
					<fieldset class="opening-size">
						<legend>Размеры проёма</legend>
						<button class="text-action guide-open" type="button" aria-haspopup="dialog">
							<svg aria-hidden="true" class="line-icon"><use href="#measure"/></svg>Как измерить
						</button>
						<div class="form-pair">
							<input type="text" name="width" aria-label="Ширина проёма в миллиметрах" placeholder="Ширина, мм" inputmode="numeric" maxlength="8">
							<input type="text" name="height" aria-label="Высота проёма в миллиметрах" placeholder="Высота, мм" inputmode="numeric" maxlength="8">
						</div>
						<p class="size-note" aria-live="polite">Если точных размеров нет, поля можно пропустить.</p>
					</fieldset>
					<label>Комментарий <span>Необязательно</span>
						<textarea name="comment" rows="2" maxlength="1200" placeholder="Например, нужны двое ворот для тёплого склада"></textarea>
					</label>
					<div class="form-actions">
						<button class="button primary" type="submit">Подготовить заявку</button>
						<p>Вы сможете проверить текст и отправить его с вашей почты. <a href="https://sidplus.ru/include/licenses_detail.php" target="_blank" rel="noopener noreferrer">Обработка данных</a></p>
					</div>
				</form>
			</div>
		</section>
