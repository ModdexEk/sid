<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

/** @var CMain $APPLICATION */
?>
<!doctype html>
<html lang="<?= htmlspecialchars(LANGUAGE_ID ?: "ru", ENT_QUOTES, "UTF-8") ?>">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="theme-color" content="#101214">
	<link rel="icon" type="image/svg+xml" href="<?= SITE_TEMPLATE_PATH ?>/images/favicon.svg">
	<title><?php $APPLICATION->ShowTitle(); ?></title>
	<?php $APPLICATION->ShowHead(); ?>
	<link rel="stylesheet" href="<?= SITE_TEMPLATE_PATH ?>/template_styles.css?v=1.0.0">
</head>
<body id="top">
	<?php $APPLICATION->ShowPanel(); ?>
	<a class="skip" href="#main">К содержанию</a>
	<?php require __DIR__ . "/include/symbols.php"; ?>

	<header class="header">
		<div class="wrap header-inner">
			<a href="#top" class="brand" aria-label="SIDPLUS, в начало страницы">
				<img src="<?= SITE_TEMPLATE_PATH ?>/images/logo-sidplus.svg" width="174" height="42" alt="SIDPLUS">
			</a>
			<button class="menu-toggle" type="button" aria-controls="menu" aria-expanded="false" aria-label="Открыть меню">
				<span></span><span></span>
			</button>
			<nav id="menu" aria-label="Основное меню">
				<?php
				$APPLICATION->IncludeComponent(
					"bitrix:menu",
					"top",
					array(
						"ALLOW_MULTI_JOIN" => "N",
						"CHILD_MENU_TYPE" => "top",
						"DELAY" => "N",
						"MAX_LEVEL" => "1",
						"MENU_CACHE_GET_VARS" => array(),
						"MENU_CACHE_TIME" => "3600",
						"MENU_CACHE_TYPE" => "A",
						"MENU_CACHE_USE_GROUPS" => "Y",
						"ROOT_MENU_TYPE" => "top",
						"USE_EXT" => "N",
						"COMPONENT_TEMPLATE" => "top",
					),
					false
				);
				?>
			</nav>
			<?php
			$APPLICATION->IncludeFile(
				SITE_DIR . "include/sidplus/header_phone.php",
				array(),
				array("MODE" => "html", "NAME" => "Телефон в шапке", "TEMPLATE" => "")
			);
			$APPLICATION->IncludeFile(
				SITE_DIR . "include/sidplus/header_cta.php",
				array(),
				array("MODE" => "html", "NAME" => "Кнопка в шапке", "TEMPLATE" => "")
			);
			?>
		</div>
	</header>

	<main id="main">
