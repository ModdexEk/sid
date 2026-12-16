<?php
require $_SERVER["DOCUMENT_ROOT"] . "/bitrix/header.php";

/** @var CMain $APPLICATION */
$APPLICATION->SetTitle("SIDPLUS — скоростные ПВХ-ворота SHTROMAT");
$APPLICATION->SetPageProperty(
	"description",
	"Сравните размеры и скорость ворот SHTROMAT для цехов, складов, автомоек и ангаров. Подбор по размерам проёма, монтаж и обслуживание по России."
);

$sidplusSections = array(
	"hero" => "Обложка",
	"benefits" => "Услуги",
	"catalog" => "Ворота по назначению",
	"about" => "О компании",
	"process" => "Как мы работаем",
	"contact" => "Контакты и заявка",
);

foreach ($sidplusSections as $sidplusFile => $sidplusName) {
	$APPLICATION->IncludeFile(
		SITE_DIR . "include/sidplus/" . $sidplusFile . ".php",
		array(),
		array("MODE" => "html", "NAME" => $sidplusName, "TEMPLATE" => "")
	);
}
?>
<?php require $_SERVER["DOCUMENT_ROOT"] . "/bitrix/footer.php"; ?>
