<?php
if (!defined("B_PROLOG_INCLUDED") || B_PROLOG_INCLUDED !== true) die();

/** @var array $arParams */
/** @var array $arResult */
foreach ($arResult as $arItem) {
	if (isset($arItem["DEPTH_LEVEL"]) && $arItem["DEPTH_LEVEL"] > 1) continue;
	$selected = !empty($arItem["SELECTED"]);
	?><a href="<?= htmlspecialchars($arItem["LINK"], ENT_QUOTES, "UTF-8") ?>"<?= $selected ? ' class="selected" aria-current="page"' : "" ?>><?= htmlspecialchars($arItem["TEXT"], ENT_QUOTES, "UTF-8") ?></a><?php
}
