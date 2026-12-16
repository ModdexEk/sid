<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

/** @var CMain $APPLICATION */
?>
	</main>

	<footer>
		<div class="wrap">
			<div class="footer-main">
				<div class="footer-brand">
					<a class="brand" href="#top" aria-label="SIDPLUS, в начало страницы">
						<img src="<?= SITE_TEMPLATE_PATH ?>/images/logo-sidplus.svg" alt="SIDPLUS" width="174" height="42">
					</a>
					<?php
					$APPLICATION->IncludeFile(
						SITE_DIR . "include/sidplus/footer_tagline.php",
						array(),
						array("MODE" => "html", "NAME" => "Подпись под логотипом в подвале", "TEMPLATE" => "")
					);
					?>
				</div>
				<div>
					<h3>Виды ворот</h3>
					<?php
					$APPLICATION->IncludeComponent(
						"bitrix:menu",
						"footer",
						array(
							"ALLOW_MULTI_JOIN" => "N",
							"CHILD_MENU_TYPE" => "footer_products",
							"DELAY" => "N",
							"MAX_LEVEL" => "1",
							"MENU_CACHE_GET_VARS" => array(),
							"MENU_CACHE_TIME" => "3600",
							"MENU_CACHE_TYPE" => "A",
							"MENU_CACHE_USE_GROUPS" => "Y",
							"ROOT_MENU_TYPE" => "footer_products",
							"USE_EXT" => "N",
							"COMPONENT_TEMPLATE" => "footer",
						),
						false
					);
					?>
				</div>
				<div>
					<h3>Компания</h3>
					<?php
					$APPLICATION->IncludeComponent(
						"bitrix:menu",
						"footer",
						array(
							"ALLOW_MULTI_JOIN" => "N",
							"CHILD_MENU_TYPE" => "footer_company",
							"DELAY" => "N",
							"MAX_LEVEL" => "1",
							"MENU_CACHE_GET_VARS" => array(),
							"MENU_CACHE_TIME" => "3600",
							"MENU_CACHE_TYPE" => "A",
							"MENU_CACHE_USE_GROUPS" => "Y",
							"ROOT_MENU_TYPE" => "footer_company",
							"USE_EXT" => "N",
							"COMPONENT_TEMPLATE" => "footer",
						),
						false
					);
					?>
				</div>
				<div>
					<h3>Связаться с нами</h3>
					<?php
					$APPLICATION->IncludeFile(
						SITE_DIR . "include/sidplus/footer_contacts.php",
						array(),
						array("MODE" => "html", "NAME" => "Контакты в подвале", "TEMPLATE" => "")
					);
					?>
				</div>
			</div>
			<div class="footer-end">
				<?php
				$APPLICATION->IncludeFile(
					SITE_DIR . "include/sidplus/footer_copyright.php",
					array(),
					array("MODE" => "html", "NAME" => "Копирайт", "TEMPLATE" => "")
				);
				$APPLICATION->IncludeFile(
					SITE_DIR . "include/sidplus/footer_policy.php",
					array(),
					array("MODE" => "html", "NAME" => "Ссылка на политику конфиденциальности", "TEMPLATE" => "")
				);
				?>
				<a href="#top" class="back-top">Наверх <svg class="arrow up" aria-hidden="true"><use href="#arrow"/></svg></a>
			</div>
		</div>
	</footer>

	<?php require __DIR__ . "/include/dialogs.php"; ?>

	<script src="<?= SITE_TEMPLATE_PATH ?>/js/models.js?v=1.0.0"></script>
	<script src="<?= SITE_TEMPLATE_PATH ?>/js/script.js?v=1.0.0"></script>
</body>
</html>
