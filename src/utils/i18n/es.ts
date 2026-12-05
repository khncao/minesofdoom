/**
 * Spanish (es) translation table. Typed as `Record<TranslationKey, string>`
 * against the English key set, so a missing or extra key is a compile
 * error; `{placeholder}` parity is additionally pinned in i18n.test.ts.
 * Same casing/emoji conventions as en.ts (ALL-CAPS button style).
 */
import type { TranslationKey } from "./en";

export const es: Record<TranslationKey, string> = {
  // --- Loading & errors -------------------------------------------------
  "loading.mine": "cargando la mina…",
  "error.title": "⛏️ Algo salió mal",
  "error.body":
    "El juego tuvo un error inesperado y dejó de mostrarse. Tu partida está " +
    "a salvo: se guarda automáticamente en el dispositivo y estará aquí " +
    "cuando el juego vuelva a abrir.",
  "error.contextHeading": "lo que estaba pasando:",
  "error.tryAgain": "Reintentar",
  "error.reloadPage": "Recargar página",
  "error.hint":
    "Mantén pulsado el texto del error para copiarlo. Los errores " +
    "recientes también quedan en menú → Ajustes → “Errores recientes (dep.)” " +
    "tras un reinicio.",

  // --- Main screen ------------------------------------------------------
  "main.upgrades": "MEJORAS",
  "main.a11yShowUpgrades": "Mostrar mejoras",
  "main.a11yHideUpgrades": "Ocultar mejoras",
  "main.a11yCloseUpgrades": "Cerrar mejoras",
  "main.a11yAffordablePurchase": "Hay una mejora disponible a tu alcance",
  "main.a11yMenu": "Menú",
  "main.a11yLeaderboard": "Clasificación — los mejores mineros",

  // --- Toasts / messages --------------------------------------------------
  "toast.depth": "¡Profundidad {depth}m — cada vez más profundo en la cueva!",
  "toast.enteredTier": "¡Entraste en {tier}! Poder de clic ×{bonus}",
  "toast.tierComplete":
    "🏆 ¡{tier} completado! +{bonus} 🪨 — desbloquea: {unlock}",
  "toast.achievement": "🏅 {label}! +{bonus} 🪨",
  "toast.vein": "¡Encontraste una veta! +1 💎",
  "toast.skinImageSaved": "Imagen de piel personalizada guardada",
  "toast.skinImageInvalid":
    "Esa imagen no se pudo usar: prueba una imagen PNG más simple",
  "toast.skinAudioSaved": "Sonido de balanceo guardado",
  "toast.skinAudioInvalid":
    "Ese archivo de sonido no se pudo usar: usa un .wav de menos de 3 segundos",
  "toast.skinSampleEquipped": "Muestra equipada — ¡pruébala con un golpe!",
  "toast.skinUnsupported":
    "Las subidas no están disponibles en esta plataforma",
  "toast.skinCleared": "Subidas de piel personalizada borradas",
  "toast.comboUp": "¡Combo x{mult}!",
  "toast.comboDropped": "¡El combo bajó a {combo}!",
  "toast.comboLost": "¡Combo perdido!",
  "toast.idleReminder":
    "La mina sigue recogiendo mientras no estás, y tu progreso se guarda " +
    "automáticamente — ¡vuelve a ver lo acumulado!",
  "toast.gemPocket":
    "¡Se formó un bolsillo de minerales en la cueva — tócalo para un bonus!",
  "toast.gemPocketCollected": "Bolsillo de minerales: +{bonus} minerales",
  "toast.saved": "Partida guardada",
  "toast.settingsSaved": "Guardado",
  "toast.invalidSaveCode": "Código de guardado no válido.",
  "toast.saveImported": "¡Guardado importado!",
  "toast.cloudRestored": "Partida recuperada desde la copia en la nube",
  "toast.cloudNoBackup": "Todavía no hay copia en la nube",
  "toast.cloudRestoreFailed": "No se pudo leer la copia en la nube",
  "toast.dataDeleted": "Tus datos se han eliminado del servidor",
  "toast.dataDeleteFailed":
    "No se pudo contactar al servidor — no se eliminó nada",
  "toast.welcomeBack":
    "¡Bienvenido de nuevo! Tus mineros recogieron {count} 🪨 mientras no estabas.",
  "toast.saveFailed": "Aviso: no se pudo guardar tu partida.",
  "toast.dailyBonus": "Bonus diario: +{bonus} minerales",
  "toast.dailyBonusStreak":
    "Bonus diario: +{bonus} minerales (¡racha de {streak} días!)",
  "toast.dailyBonusGrace":
    "Bonus diario: +{bonus} minerales — un día perdido cubierto (¡racha de {streak} días!)",
  "toast.dailyBonusFreeze":
    "Bonus diario: +{bonus} minerales — una pausa de racha cubrió el día perdido (¡racha de {streak} días!)",
  "toast.dailyBonusRepair":
    "Reparación de racha: +{bonus} minerales (¡racha de {streak} días recuperada!)",
  "toast.dailyEquation": "¡Ecuación del día resuelta: +{bonus} de minerales!",
  "toast.dailyEquationStart":
    "Ecuación del día: resuélvela para +{bonus} minerales — los errores no cuestan nada",
  "toast.weeklyContract":
    "Contrato semanal completado: +{bonus} minerales y +{gems} gemas",
  "toast.questClaimed": "Misión completada: +{gems} 💎",
  "toast.iapPackUnlocked": "Desbloqueaste {name} — ¡búscalo en Cosméticos!",
  "toast.adFinishedGems": "Anuncio terminado: +{count} 💎",
  "toast.adFinishedDouble":
    "Anuncio terminado: botín offline doblado (+{count} 🪨)",
  "toast.adFinishedTopUp":
    "Anuncio terminado: recarga offline +2h (+{count} 🪨)",
  "toast.adFinishedCombo": "Anuncio terminado: combo restaurado a {combo}",
  "toast.adClosedEarly": "Anuncio cerrado antes de tiempo — sin recompensa.",

  // --- Combo indicator ----------------------------------------------------
  "combo.active": "🔥 combo de {combo}x",
  "combo.untilNext": "{count} más → ×{mult}",
  // La píldora de "combo guardado" de la pantalla principal (todo: "Allow
  // saving combo with rewarded-ad"): aparece justo después de perder un
  // combo que vale multiplicador, con los segundos restantes de la oferta;
  // el toque es el toque de "ver anuncio".
  "combo.saveOffer": "🔥 Combo {combo} perdido — guárdalo ({time}s)",
  "combo.saveOfferClaiming": "🔥 Guardando combo {combo}…",

  // --- Equation area ------------------------------------------------------
  "equation.hint": "×{mult}{suffix}",
  "equation.tagHard": "difícil",
  // --- Pista contextual para la pregunta ACTUAL -------------------------
  // Solo técnicas. Nunca los números de la ecuación actual: enseñar los
  // operandos sería entregar la aritmética (y en varias formas, también la
  // respuesta), convirtiendo la pista en un botón de resolver.
  "hint.open": "Pista para esta pregunta",
  "hint.modalTitle": "CÓMO HACERLA",
  "hint.modalClose": "ENTENDIDO",
  "hint.multiply":
    "Descompónlo: 7 × 8 es 7 × 5 + 7 × 3, y los números redondos van más rápido que los exactos.",
  "hint.add":
    "Redondea un lado a una decena y corrige después: 47 + 28 es 47 + 30 − 2.",
  "hint.subtract":
    "Resta desde el número redondo y devuelve después: 52 − 18 es 52 − 20 + 2.",
  "hint.division":
    "Léelo al revés: ¿qué multiplicado por el divisor da el dividendo?",
  "hint.percent":
    "Los dos números se intercambian: el 8% de 50 es el 50% de 8. El 50% es la mitad, el 25% es la cuarta.",
  "hint.square":
    "Para un número que acaba en 5: multiplica sus primeras cifras por una más y añade 25 al final.",
  "hint.missing":
    "Trabaja al revés. En a + b = ? resta; en a × b = ? divide.",
  "hint.missingDivisor":
    "La ? está debajo del ÷, así que ya no divides: pregunta qué multiplicado por el resultado da el total.",
  "hint.balance":
    "Los dos lados deben dar el mismo total: suma primero el lado más cargado y quita lo que ya había.",
  "hint.sequence":
    "Mira los SALTOS entre los términos, no los términos. Saltos que suben es +; saltos que crecen es ×.",
  "hint.tip":
    "El 10% es mover la coma un lugar a la izquierda. El 20% es el doble, el 5% la mitad, y el 15% es la suma.",
  "hint.discount":
    "Resta el porcentaje por partes: el 15% es 10% + 5%, así que quita ambos del precio.",
  "hint.change":
    "Cuenta hasta el billete, o resta el precio al billete: normalmente es " +
    "más rápido restar.",
  "hint.time":
    "Contar hasta la siguiente hora y seguir es más rápido que contar a través de la hora.",
  "hint.splitBill":
    "Busca una parte redonda y reparte la cola una segunda vez.",
  "hint.unitPrice":
    "Precio × cantidad para el total. Para el precio de uno, divide el " +
    "total entre la cantidad — y puede salir en céntimos.",
  "hint.hardMode":
    "Tres términos, estrictamente de izquierda a derecha. Resuelve los dos primeros y usa ese resultado.",

  // --- Purchase buttons ---------------------------------------------------
  "purchase.groupMinerals": "GASTAR 🪨 MINERALES",
  "purchase.groupGems": "GASTAR 💎 GEMAS",
  "purchase.groupPrestige": "PRESTIGIO",
  // Botones de "comprar todo" en los encabezados de grupo (todo: buy-all
  // buttons): niveles totales y coste total del plan, en la moneda del grupo.
  "purchase.buyAllMinerals": "⚡ TODO +{count} (-{cost} 🪨)",
  "purchase.buyAllGems": "⚡ TODO +{count} (-{cost} 💎)",
  "purchase.a11yBuyAllMinerals":
    "Comprar todas las mejoras de minerales: +{count} niveles",
  "purchase.a11yBuyAllGems":
    "Comprar todas las mejoras de gemas: +{count} niveles",
  "purchase.nextCost": ", siguiente {cost}",
  "purchase.upgradePower": "MEJORAR PODER (-{cost} 🪨) ({power})",
  "purchase.upgradeMiners": "MEJORAR MINEROS (-{cost} 🪨) ({power})",
  "purchase.upgradeMinersLocked": "🔒 MEJORAR MINEROS (Prospector's License)",
  "purchase.buyGem": "COMPRAR UNA GEMA (-{cost} 🪨)",
  "purchase.buyMiner": "COMPRAR UN MINERO (-{cost} 💎) ({count}{next})",
  "purchase.buyFastMiner":
    "CONTRATAR A {char}, LA CREW {aura} (-{cost} 💎) ({count}, {output}/s cada uno{next})",
  "purchase.buyFastMinerLocked": "🔒 COMPRAR MINERO RÁPIDO (Deep Shaft)",
  "purchase.buyLegendaryMiner":
    "CONTRATAR A {char}, LA CREW {aura} (-{cost} 💎) ({count}, {output}/s cada uno{next})",
  "purchase.buyLegendaryMinerLocked":
    "🔒 COMPRAR MINERO LEGENDARIO (Motherlode)",
  "purchase.gemChanceLocked": "🔒 SUERTE DE GEMAS +1% (Deep Shaft)",
  "purchase.gemChanceMaxed": "SUERTE DE GEMAS {pct}% (MÁX)",
  "purchase.gemChance": "SUERTE DE GEMAS +1% (-{cost} 💎) (ahora {pct}%)",
  "purchase.clickBoostLocked": "🔒 CLIC ×2 (Magma Frontier)",
  "purchase.clickBoostMaxed": "PODER DE CLIC ×{mult} (MÁX)",
  "purchase.clickBoost": "CLIC ×2 (-{cost} 💎) (ahora ×{mult})",
  "purchase.comboResistLocked": "🔒 RESISTENCIA DE COMBO (Magma Frontier)",
  "purchase.comboResistMaxed": "RESISTENCIA DE COMBO (conserva {pct}%) (MÁX)",
  "purchase.comboResist": "RESISTENCIA DE COMBO (-{cost} 💎) (conserva {pct}%)",
  "purchase.sinkNewShaftLocked": "🔒 HUNDIR NUEVO POZÓ (Magma Frontier)",
  "purchase.sinkNewShaftCanBank":
    "⛏️ HUNDIR NUEVO POZÓ → ×{next} (ahora ×{banked})",
  "purchase.sinkNewShaftNeed":
    "⛏️ HUNDIR NUEVO POZÓ ×{banked} — hacen falta {at} 🪨 en total para ×{next}",
  "purchase.sinkNewShaftMax": "⛏️ HUNDIR NUEVO POZÓ ×{banked} (MÁX)",

  // --- Daily bonus --------------------------------------------------------
  "a11y.dailyClaimable": "Reclamar bonus diario: +{bonus} minerales",
  "a11y.dailyClaimableStreak":
    "Reclamar bonus diario: +{bonus} minerales, inicia la racha del día {day}",
  "a11y.dailyClaimed":
    "Bonus diario reclamado hoy. Vuelve mañana para el siguiente bonus.",
  "a11y.streakFreezes": "Pausas de racha: {count}",
  "a11y.dailyEquationPending":
    "Ecuación del día: sin resolver (+{bonus} minerales)",
  "a11y.dailyEquationSolved": "Ecuación del día: resuelta hoy",
  "a11y.weeklyClaimable":
    "Abrir misiones — reclamar +{bonus} minerales y +{gems} gemas",
  "a11y.weeklyProgress":
    "Abrir misiones — {done} de {total} objetivos semanales completados",
  "a11y.weeklyClaimed": "Abrir misiones — contrato semanal reclamado",
  "weekly.title": "CONTRATO SEMANAL",
  "weekly.statusInProgress": "{done} de {total} tareas completadas esta semana",
  "weekly.statusClaimable": "Todas las tareas completadas — reclama tu bonus",
  "weekly.statusClaimed":
    "Reclamado esta semana — el nuevo contrato abre el lunes",
  "weekly.resetNote": "Las tareas y el bonus se reinician cada lunes",
  "weekly.claim": "RECLAMAR +{bonus} MINERALES +{gems} 💎",
  "weekly.rewardNote":
    "Completa las {total} tareas para reclamar +{bonus} minerales +{gems} 💎",
  "weekly.answer75": "Responde 75 ecuaciones correctamente",
  "weekly.mine500k": "Extrae 500k minerales",
  "weekly.own2Miners": "Contrata 2 mineros más",

  // --- Registro de misiones (misiones diarias + el contrato semanal) -----
  "quest.logTitle": "REGISTRO DE MISIONES",
  "quest.dailyTitle": "MISIONES DE HOY",
  "quest.dailyStatus": "{done} de {total} completadas — {claimable} por reclamar",
  "quest.dailyDone": "Todo hecho por hoy — nuevas misiones a medianoche",
  "quest.dailyResetNote": "Las misiones se reinician a medianoche",
  "quest.rewardNote": "Paga +{gems} 💎",
  "quest.claim": "RECLAMAR +{gems} 💎",
  "quest.claimed": "RECLAMADA",
  "quest.answerTen": "Responde 10 ecuaciones correctamente",
  "quest.answerTwentyFive": "Responde 25 ecuaciones correctamente",
  "quest.mineSmall": "Extrae 2.000 minerales",
  "quest.mineMid": "Extrae 25.000 minerales",
  "quest.mineBig": "Extrae 150.000 minerales",
  "quest.hireMiner": "Contrata un minero",
  "a11y.questClaim": "Reclamar la gema de: {label}",

  // --- Save button ---------------------------------------------------------
  "a11y.save": "Guardar partida",
  "a11y.saveDirty": "Guardar partida (cambios sin guardar)",

  // --- Onboarding ---------------------------------------------------------
  "onboarding.1.title": "Extrae las cuentas",
  "onboarding.1.body":
    "Resuelve la ecuación de arriba para ganar minerales. Mantener pulsada " +
    "la cueva (sostén largo) también funciona, pero es una forma más lenta " +
    "de excavar.",
  "onboarding.2.title": "Mantén el combo vivo",
  "onboarding.2.body":
    "Cada respuesta correcta suma a tu combo — cada 10 seguidas multiplica " +
    "tus ganancias en +1. Las respuestas erradas y el sostén de la cueva lo " +
    "rompen, así que responde rápido y no toques la cueva mientras escribes.",
  "onboarding.3.title": "Contrata mineros",
  "onboarding.3.body":
    "Gasta minerales en mejoras y mineros abajo. Los mineros excavan por " +
    "ti automáticamente — incluso con el juego cerrado. Mira los objetivos 🎯 " +
    "para saber qué viene.",
  // Paso de configuración inicial (mismas claves que el panel de ajustes
  // para los nombres de operadores y las etiquetas, ver en.ts).
  "onboarding.4.title": "Configura tus cuentas",
  "onboarding.4.body":
    "Elige los tipos de ecuación que quieres minar — y cómo escribirás las " +
    "respuestas. Puedes cambiar todo esto luego en Ajustes.",
  "onboarding.setup.operators": "Tipos de ecuación",
  "onboarding.skip": "Saltar",
  "onboarding.next": "Siguiente",
  "onboarding.start": "¡A minar! ⛏️",
  "onboarding.a11ySkip": "Saltar tutorial",
  "onboarding.a11yNext": "Siguiente paso",
  "onboarding.a11yStart": "Empezar a minar",

  // --- Menu ----------------------------------------------------------------
  "menu.settings": "⚙️ Ajustes",
  "menu.save": "💾 Guardado",
  "menu.account": "👤 Cuenta",
  "menu.goals": "🎯 Objetivos",
  "menu.records": "📊 Récords",
  "menu.collection": "🧰 Colección",
  "menu.about": "ℹ️ Información",

  // --- Settings ------------------------------------------------------------
  "settings.language": "🌐 Idioma:",
  "lang.auto": "Automático",
  "settings.autosave": "Intervalo de autoguardado (segundos): ",
  "settings.maxNumber": "Valor máximo de la constante en ecuaciones (3–99): ",
  "settings.operatorHelp": "Mantén pulsado un operador para ver cuánto paga",
  "settings.operatorEquations": "Ecuaciones de {name}",
  "settings.tooltipHard": "Ecuaciones de modo difícil",
  "settings.tooltipEmojiArt": "Arte de emoji (modo ligero)",
  "settings.tooltipHaptics": "Retroalimentación háptica",
  "settings.tooltipReduceEffects": "Reducir efectos",
  "settings.tooltipTextSize": "Tamaño del texto",
  "settings.textSize": "Tamaño del texto",
  "settings.textSizeHelp":
    "Escala el texto de toda la interfaz del juego (85–130 %). Se aplica al " +
    "instante y se guarda en tu dispositivo.",
  "settings.tooltipIdleReminder": "Recordatorio de inactividad",
  "settings.tooltipShowAll": "Mostrar siempre todos los botones de mejora",
  "settings.gainFormula":
    "Minerales por respuesta correcta = respuesta × poder de clic × " +
    "multiplicador de combo, más cualquier bonus de operador. Las ecuaciones " +
    "de modo difícil pagan ×2 más.",
  "settings.op.multiply": "Sin bonus de operador (×1).",
  "settings.op.add": "Sin bonus de operador (×1).",
  "settings.op.subtract":
    "Bonus de operador ×2. Las respuestas siempre son enteras y no negativas.",
  "settings.op.division":
    "Bonus de operador ×10. La división siempre es exacta.",
  "settings.op.percent":
    "Bonus de operador ×3. Solo 10/25/50% — siempre exacto.",
  "settings.op.square": "Bonus de operador ×4. La respuesta es a².",
  "settings.op.missing":
    "Bonus de operador ×3. Encuentra el número que va en la «?».",
  "settings.op.missingDivisor":
    "Bonus de operador ×5. La «?» es el divisor: «24 ÷ ? = 6» quiere " +
    "decir «6 × cuánto = 24?».",
  "settings.op.balance":
    "Bonus de operador ×4. Iguala los dos lados de la ecuación.",
  "settings.op.sequence":
    "Bonus de operador ×4. Encuentra el siguiente número de la secuencia.",
  "settings.op.tip":
    "Bonus de operador ×3. La respuesta es la cuenta más la propina, en " +
    "dólares y céntimos.",
  "settings.op.discount":
    "Bonus de operador ×3. La respuesta es lo que pagas de verdad una vez " +
    "sacado el porcentaje.",
  "settings.op.change":
    "Bonus de operador ×2. La vuelta siempre es el billete menos el precio.",
  "settings.op.time":
    "Bonus de operador ×4. La respuesta son los minutos enteros entre las " +
    "dos horas.",
  "settings.op.splitBill":
    "Bonus de operador ×4. La cuenta siempre sale exacta entre las personas.",
  "settings.op.unitPrice":
    "Bonus de operador ×4. Las dos direcciones: precio × cantidad, y total ÷ " +
    "cantidad para el precio de uno.",
  "settings.opName.multiply": "multiplicación",
  "settings.opName.add": "suma",
  "settings.opName.subtract": "resta",
  "settings.opName.division": "división",
  "settings.opName.percent": "porcentaje",
  "settings.opName.square": "cuadrado",
  "settings.opName.missing": "número que falta",
  "settings.opName.missingDivisor": "divisor que falta",
  "settings.opName.balance": "igualar la ecuación",
  "settings.opName.sequence": "secuencia",
  "settings.opName.tip": "propina",
  "settings.opName.discount": "descuento",
  "settings.opName.change": "vuelta",
  "settings.opName.time": "tiempo transcurrido",
  "settings.opName.splitBill": "repartir la cuenta",
  "settings.opName.unitPrice": "precio por unidad",
  "settings.multiplySymbol": "Símbolos: ",
  "settings.drills": "Ejercicios (desactivados por defecto, solo modo fácil):",
  "settings.realWorld":
    "Cálculo de la vida real (desactivado por defecto, solo modo fácil):",
  "settings.moneyNote":
    "La propina, el descuento y repartir la cuenta usan números enteros, " +
    "pero la respuesta puede acabar en céntimos: usa la tecla . del teclado " +
    "en pantalla, o el teclado decimal del sistema.",
  "settings.hardMode": "Modo difícil (3 términos ×2): ",
  "settings.hardModeLocked": "🔒 Modo difícil (Motherlode): ",
  "settings.hardModeHelp":
    "Ecuaciones de 3 términos (a ○ b ○ c, de izquierda a derecha) que pagan " +
    "×2 lo normal. El bonus extra viene del tercer término: más aritmética, " +
    "respuestas más grandes.",
  // --- Trucos de cálculo mental (todo: sección de consejos) ---------------
  "settings.tips": "Trucos de cálculo mental",
  "settings.tip.next": "Consejo siguiente",
  "settings.tip.add.title": "Suma por trozos",
  "settings.tip.add.body":
    "Descompón el número hasta llegar a uno redondo: 47 + 28 = 47 + 30 − 2 " +
    "= 75. Redondear arriba y luego restar lo que sobra suele ser más " +
    "rápido que sumar la última cifra.",
  "settings.tip.five.title": "Multiplicar por 5",
  "settings.tip.five.body":
    "×5 es ×10 y luego dividir entre 2: 24 × 5 = 240 ÷ 2 = 120. También " +
    "funciona al revés: divide entre 2 y luego ×10.",
  "settings.tip.nine.title": "Multiplicar por 9",
  "settings.tip.nine.body":
    "×9 es ×10 y luego restar el número: 9 × 7 = 70 − 7 = 63.",
  "settings.tip.dblhalve.title": "Doblar y dividir",
  "settings.tip.dblhalve.body":
    "×4 es doblar dos veces; ×8 es doblar tres. Dividir entre 2 es la otra " +
    "mitad del mismo truco: 36 ÷ 4 = 18 ÷ 2 = 9.",
  "settings.tip.percent.title": "El porcentaje es solo × y luego ÷100",
  "settings.tip.percent.body":
    "Los dos números pueden intercambiar libremente: el 8% de 50 = el 50% " +
    "de 8 = 25. Rápidos: el 50% es dividir entre 2, el 25% es dividir entre " +
    "4, el 10% es mover la coma un lugar a la izquierda.",
  "settings.tip.square.title": "Cuadrados que terminan en 5",
  "settings.tip.square.body":
    "Para a5: multiplica a por a+1 y añade 25 al final. 35² → 3 × 4 = 12, " +
    "luego 1225. 65² → 6 × 7 = 42, luego 4225.",
  "settings.tip.missing.title": "Número faltante: trabaja al revés",
  "settings.tip.missing.body":
    "El número que falta deshace la otra operación: en a + b = ? resta; en " +
    "a × b = ? divide. Pregúntate qué operación esconde el ? y ejecútala en " +
    "sentido inverso.",
  "settings.tip.division.title": "La división es multiplicar al revés",
  "settings.tip.division.body":
    "Lee a ÷ b como «b × cuánto = a?»: 48 ÷ 6 → 6 × 8 = 48, luego 8. Si no " +
    "te suena, recorre los múltiplos de b desde 1.",
  "settings.tip.missingDivisor.title": "Divisor que falta: multiplica",
  "settings.tip.missingDivisor.body":
    "Cuando la «?» está debajo del ÷, la división deja de ser la respuesta. " +
    "24 ÷ ? = 6 se convierte en «6 × cuánto = 24?», el mismo dato que ya " +
    "practicas hacia delante, solo que leído al revés.",
  "settings.tip.balance.title": "Igualar: totales iguales, no números iguales",
  "settings.tip.balance.body":
    "6 + ? = 4 + 9 pide que coincidan los TOTALES: suma primero la derecha " +
    "(4 + 9 = 13) y luego resta lo que ya hay a la izquierda (13 − 6 = 7). " +
    "Compruébalo por el otro lado: 6 + 7 = 13.",
  "settings.tip.sequence.title": "Secuencias: busca el salto, no los números",
  "settings.tip.sequence.body":
    "Mira las diferencias entre términos, no los términos: 3, 6, 9, 12 " +
    "suma 3 cada vez. Si las diferencias cambian, el patrón es ×: 2, 4, 8. " +
    "Los cuadrados (1, 4, 9, 16) y sumar los dos anteriores (1, 1, 2, 3, " +
    "5) son los otros dos que conviene reconocer al instante.",
  "settings.tip.realTip.title": "Propinas: piensa en cincos y dieces",
  "settings.tip.realTip.body":
    "El 10% es mover la coma un lugar a la izquierda, así que el 10% de " +
    "45 son 4,50. De ahí sale el resto: el 20% es el doble, el 5% es la " +
    "mitad, y el 15% es 10% + 5%. Para llegar al total, suma la propina al " +
    "precio; para llegar a lo que pagas en una rebajas, quita esas mismas " +
    "partes.",
  "settings.tip.change.title": "La vuelta: resta del billete, no del precio",
  "settings.tip.change.body":
    "Contar hacia arriba hasta el billete es la forma lenta. Toma el número " +
    "redondo y quítale el precio: 20 − 13 = 7. Para un precio tonto como " +
    "17, redondea abajo primero: 20 − 17 son 3 (20 − 20 = 0, más los 3 de " +
    "vuelta).",
  "settings.tip.time.title": "Tiempo transcurrido: pide borrow a la hora",
  "settings.tip.time.body":
    "9:40 → 10:25 no cabe en una cuenta de minutos, así que divídelo: 20 " +
    "minutos hasta las 10:00, y luego 25 más. Cualquier tramo que cruce " +
    "una hora funciona igual: primero los minutos hasta la hora " +
    "siguiente, y después sumo lo que falte.",
  "settings.tip.discount.title": "Descuentos: quita una quinta, no una centésima",
  "settings.tip.discount.body":
    "El 15% es 10% + 5%, y el 5% es la mitad del 10%: constrúyelo en vez de " +
    "contar centésimas. 45 con 15% de descuento es 45 − (4,50 + 2,25) = " +
    "38,25. Las mismas partes sirven para la propina: súmalas al precio en " +
    "vez de restarlas.",
  "settings.tip.splitBill.title": "Repartir la cuenta: la del redondo",
  "settings.tip.splitBill.body":
    "Dividir mentalmente es difícil, así que busca un reparto redondo y " +
    "reparte la cola: 90 / 4 son 20 cada uno y sobran 10, y 10 / 4 son " +
    "2,50 — luego 22,50 cada uno. Reparte la parte incómoda la segunda, " +
    "nunca la primera.",
  "settings.tip.unitPrice.title": "Precio por unidad: las dos preguntas, en ambos sentidos",
  "settings.tip.unitPrice.body":
    "Calcular el total es solo multiplicar: 4 cada uno × 12 son 48. Calcular " +
    "cuánto cuesta UNO es dividir el total entre la cantidad: 30 por 12 son " +
    "2,50 cada uno. Al dividir, ve primero a una parte redonda y pasa la " +
    "cola otra vuelta — nunca redondees la respuesta.",
  "settings.haptics": "Retroalimentación háptica: ",
  "settings.hapticsHelp":
    "Activado (por defecto): el dispositivo vibra con los eventos de la " +
    "jugada — un toque corto en cada golpe de pico (las ganancias grandes " +
    "vibran un poco más), un latido en las respuestas correctas, un golpe " +
    "en las incorrectas, y un doble toque en logros y compras. " +
    "Desactivado: sin vibración; el sonido no se ve afectado. En " +
    "dispositivos sin vibrador no cambia nada de ninguna forma.",
  "settings.reduceEffects": "Reducir efectos: ",
  "settings.reduceEffectsHelp":
    "Activado: apaga los efectos decorativos — las explosiones de " +
    "escombros, el destello de la racha, el pulso del bolsillo de gemas, " +
    "el balanceo de los mineros y el pulso del indicador de guardado. Es " +
    "el interruptor manual para los jugadores de Android/iOS, donde la " +
    "preferencia del sistema no llega al juego; en la web la preferencia " +
    "de movimiento reducido del sistema sigue funcionando por sí sola. " +
    "Desactivado (por defecto): efectos activados, y la preferencia del " +
    "sistema decide donde está disponible.",
  "settings.tooltipMusic": "Ambiente de cueva",
  "settings.music": "Ambiente de cueva: ",
  "settings.musicHelp":
    "Un zumbido suave de cueva en bucle bajo los efectos de sonido " +
    "(activado por defecto). Su nivel tiene su propia configuración de " +
    "volumen de música, y el botón de silencio del menú sigue " +
    "imponiéndose: con silencio activado no suena nada. Desactivado: " +
    "silencio bajo los efectos.",
  "settings.tooltipSoundVolume": "Volumen de sonido",
  "settings.soundVolume": "Volumen de sonido: ",
  "settings.soundVolumeHelp":
    "El nivel de todos los efectos de sonido del juego (0–100 %, por defecto " +
    "100 %). − y + ajustan en pasos de 10 % y se aplican al instante. El " +
    "botón de silencio del menú sigue imponiéndose: con silencio activado, " +
    "el volumen no cambia nada.",
  "a11y.decreaseSoundVolume": "Bajar el volumen de sonido",
  "a11y.increaseSoundVolume": "Subir el volumen de sonido",
  "settings.tooltipMusicVolume": "Volumen de música",
  "settings.musicVolume": "Volumen de música: ",
  "settings.musicVolumeHelp":
    "El nivel de la música ambiental de la cueva (0–100 %, por defecto " +
    "50 %). − y + ajustan en pasos de 10 % y se aplican al instante. Es " +
    "independiente del volumen de los efectos de sonido: la música se " +
    "puede oír con los efectos bajados y viceversa. El botón de silencio " +
    "del menú sigue imponiéndose: con silencio activado no suena nada.",
  "a11y.decreaseMusicVolume": "Bajar el volumen de la música",
  "a11y.increaseMusicVolume": "Subir el volumen de la música",
  "settings.tooltipNotation": "Notación de los números",
  "settings.notation": "Notación de los números: ",
  "settings.notationHelp":
    "Cómo se escriben los números grandes en todo el juego. Compacta (por " +
    "defecto): sufijos cortos como 1,2 M — el estándar del género. Simple: " +
    "números completos con separadores de miles, 1.234.567. Toca la muestra " +
    "para cambiar; se aplica al instante a contadores, costes, récords y " +
    "insignias compartidas. Puremente estético: los valores nunca cambian.",
  "a11y.cycleNumberNotation":
    "Cambiar la notación de los números entre compacta y simple",
  "settings.idleReminder": "Recordatorio de inactividad: ",
  "settings.idleReminderHelp":
    "Activado (por defecto): tras un minuto sin tocar la cueva ni responder " +
    "una ecuación, un mensaje único recuerda que la mina sigue recogiendo " +
    "mientras no estás y que el progreso se guarda solo. Aparece a lo sumo " +
    "una vez por sesión y no da ninguna recompensa — es información, no un " +
    "temporizador. Desactivado: silencio.",
  "settings.tooltipAnalyticsShare": "Compartir estadísticas de uso anónimas",
  "settings.analyticsShare": "Compartir estadísticas de uso anónimas: ",
  "settings.analyticsShareHelp":
    "Desactivado (por defecto): nada sale nunca de tu dispositivo. Activado: " +
    "una vez al día enviamos un registro pequeño y anónimo del patrón de " +
    "juego de este dispositivo (qué días, qué funciones, totales aproximados — " +
    "sin datos de partida, sin nombres, sin detalles de compras) para poder " +
    "mejorar el juego gratuito antes de escalarlo. Puedes desactivarlo cuando " +
    "quieras, y la acción «Borrar mis datos» de abajo borra la copia guardada " +
    "junto con todo lo demás.",
  "settings.tooltipAutoDailyEquation": "Ecuación del día automática",
  "settings.autoDailyEquation": "Ecuación del día automática: ",
  "settings.autoDailyEquationHelp":
    "Activado (por defecto): mientras la ecuación del día siga sin resolver, " +
    "aparece sola en la pantalla principal — los errores ahí no cuestan nada " +
    "y resolverla paga el bonus diario fijo. Desactivado: vuelve el botón 📅 " +
    "a la parte superior y la empiezas tú.",
  "settings.tooltipAutoDailyBonus": "Recompensa diaria automática",
  "settings.autoDailyBonus": "Recompensa diaria automática: ",
  "settings.autoDailyBonusHelp":
    "Activado (por defecto): el bonus de la racha de días se reclama solo en " +
    "cuanto está disponible — sigue saliendo el aviso habitual. Desactivado: " +
    "vuelve el botón 🎁 a la parte superior y lo reclamas tú.",
  "settings.emojiArt": "Arte de emoji (modo ligero): ",
  "settings.emojiArtHelp":
    "Desactivado (por defecto): mineros, monedas, escombros y el fondo de la " +
    "cueva son sprites de píxeles generados. Activado: emojis planos en su " +
    "lugar — más ligero en dispositivos modestos donde decodificar/renderizar " +
    "PNGs es el cuello de botella. Puro visual; la jugada no cambia.",
  "settings.showAllPurchases": "Mostrar siempre todos los botones de mejora: ",
  "settings.showAllPurchasesHelp":
    "Desactivado (por defecto): cada botón de mejora aparece solo cuando " +
    "tuviste suficientes minerales o gemas para comprar su primer nivel — la " +
    "pantalla no se satura a medida que la tienda crece. Los tres botones " +
    "básicos (mejorar poder, comprar un minero, comprar una gema) siempre se " +
    "ven. Activado: se ven todos los botones siempre, bloqueados o no.",
  "settings.secondKeypad": "Segundo teclado: ",
  "settings.secondKeypadHelp":
    "Desactivado (por defecto): un solo teclado. Activado: aparece un " +
    "segundo teclado flotando sobre la cueva para que ambos pulgares " +
    "respondan sin cambiar la sujeción, tanto en vertical como en " +
    "horizontal. Ambos se pueden arrastrar y recuerdan dónde los " +
    "dejaste. Necesita el teclado en pantalla de arriba activado.",
  "settings.onScreenKeypad": "Teclado en pantalla: ",
  "settings.onScreenKeypadHelp":
    "Activado: la casilla de respuesta nunca abre el teclado del sistema — " +
    "aparece un teclado de 3 columnas como pestaña junto a la lista de " +
    "mejoras, debajo de la cueva, y las respuestas se escriben allí. " +
    "Desactivado: la respuesta se escribe con el teclado del sistema. " +
    "Valor en el primer arranque: activado en la app, desactivado en la " +
    "web; después manda este interruptor. Se aplica de inmediato, sin " +
    "necesidad de guardar.",
  "settings.saveCode": "Código de guardado (copia / compartir)",
  "settings.export": "Exportar código",
  "settings.import": "Importar código",
  "settings.importPlaceholder": "Pega un código de guardado para importarlo",
  "settings.saveCodeHelp":
    "Exportar te da un código para copiar y compartir; al importar un código " +
    "se reemplaza tu guardado actual por el del código.",
  "settings.replayTutorial": "Repetir el tutorial",
  "settings.cloudSave": "Copia en la nube",
  "settings.cloudSim": " (simulado)",
  "settings.cloudSaveHelp":
    "Respalda tu partida cada pocos minutos y tras cada prestigio en un " +
    "slot privado y exclusivo de este dispositivo. La copia nunca aparece " +
    "en los códigos de guardado y solo reemplaza tu partida cuando la " +
    "restauras tú.",
  "settings.cloudRestore": "Restaurar desde la nube",
  "settings.cloudRestoreDescription":
    "¿Reemplazar tu guardado actual por la copia en la nube? Esto no se " +
    "puede deshacer.",
  "settings.cloudLastSyncOk": "Última sincronización: {when}",
  "settings.cloudLastSyncFailed":
    "La última sincronización falló — se reintentará sola",
  "settings.cloudNeverSynced": "Sin sincronizar todavía",
  "settings.deleteData": "Borrar mis datos",
  "settings.deleteDataDescription":
    "Elimina tu copia de seguridad en la nube y tu fila de la " +
    "clasificación del servidor. Las compras de este dispositivo se " +
    "conservan, así que la restauración sigue funcionando. No se puede " +
    "deshacer.",
  // --- Cuenta opcional (docs/todo.md "Optional login") --------------
  "settings.account": "Cuenta",
  "settings.accountDefault":
    "Continuar sin cuenta — tu progreso se guarda solo en este " +
    "dispositivo. La cuenta es opcional: te permite llevar tu partida, " +
    "compras y fila de clasificación a un dispositivo nuevo.",
  "settings.accountEmail": "Correo",
  "settings.accountPassword": "Contraseña (8–72 caracteres)",
  "settings.accountConfirmPassword":
    "Confirma la contraseña nueva (solo para crear cuenta)",
  "settings.accountSignIn": "Iniciar sesión",
  "settings.accountRegister": "Crear cuenta",
  "settings.accountGoogle": "Continuar con Google",
  "settings.accountLinkGoogle": "Vincular Google",
  "settings.accountLinkApple": "Vincular Apple",
  "settings.accountNewPassword": "Contraseña nueva",
  "settings.accountSetPassword": "Fijar una contraseña para esta cuenta",
  "settings.accountApple": "Continuar con Apple",
  "settings.accountEmailTaken":
    "Ese correo ya tiene una cuenta — inicia sesión en su lugar.",
  "settings.accountBadCredentials":
    "Ese correo y contraseña no coinciden. Revísalo o crea una cuenta " +
    "nueva.",
  "settings.accountError":
    "No se pudo alcanzar el servicio de cuentas — comprueba tu conexión " +
    "e inténtalo de nuevo.",
  "settings.accountProviderError":
    "No se pudo iniciar sesión — inténtalo de nuevo.",
  "settings.accountLinked":
    "Este dispositivo está vinculado a tu cuenta — la partida, las " +
    "compras y la clasificación la siguen a un dispositivo nuevo.",
  "settings.accountSignOut": "Cerrar sesión",
  "settings.accountDelete": "Eliminar cuenta",
  "settings.accountDeleteYes": "Sí, eliminar mi cuenta",
  "settings.accountDeleteKeep": "Conservar mi cuenta",
  "settings.accountDeleteError":
    "No se pudo eliminar la cuenta — sigue activa. Inténtalo de nuevo.",
  "settings.deleteDataAccountDescription":
    "Elimina tu cuenta y TODOS los datos vinculados en todos los " +
    "dispositivos — partidas, compras y clasificación — del servidor. " +
    "Se cerrará la sesión en todas partes. No se puede deshacer.",
  "leaderboard.submitToggle": "Enviar mis puntuaciones a la clasificación",
  "leaderboard.submitToggleHelp": "Desactivado por defecto. Al activarlo se envían tu nombre de pantalla y un identificador aleatorio del dispositivo al servidor del desarrollador para que puedas aparecer en la clasificación. No se envía nada hasta que lo actives, y puedes desactivarlo cuando quieras.",
  "leaderboard.title": "🏆 Top {limit} — el pozo más profundo",
  "leaderboard.name": "Nombre de pantalla (se muestra en la clasificación)",
  "leaderboard.refresh": "Actualizar",
  "leaderboard.loading": "Cargando la clasificación…",
  "leaderboard.unavailable":
    "No disponible ahora — inténtalo de nuevo en un minuto.",
  "leaderboard.youRow": "Tú — puesto #{rank} · {depth}m",
  "leaderboard.notRanked": "Aún no estás en el top {limit} — ¡sigue cavando!",
  "settings.saveButton": "Guardar",
  "settings.resetButton": "Reiniciar",
  "settings.resetDescription":
    "Borrará el guardado actual y volverá al estado inicial.",
  "settings.eraseAllData": "Borrar todos los datos",
  "settings.eraseAllDataDescription":
    "Borra TODO lo que esta app guarda en este dispositivo: datos " +
    "guardados, ajustes, estadísticas locales, registro de errores, " +
    "activación de anuncios y la sesión de la cuenta. No se puede " +
    "deshacer. El guardado en la nube (si existe) se conserva y se puede " +
    "restaurar después.",
  "settings.eraseAllDataFailed":
    "No se pudo borrar — puede que quede algún dato.",
  "settings.eraseAllDataDone": "Todos los datos borrados.",
  "settings.a11ySaveCode": "Tu código de guardado — selecciona para copiar",
  "settings.analytics": "Estadísticas locales (dep.)",
  "settings.clear": "Borrar",
  "settings.analyticsNote":
    "Guardado solo en este dispositivo — sin red, sin datos personales. " +
    "Borrar lo elimina; un registro nuevo empieza en la próxima apertura.",
  "settings.crash": "Errores recientes (dep.)",

  // --- Cosmetics (la tienda unificada — ver el bloque iap.*) -------------
  "cosmetics.reroll": "🎲 Nuevo aspecto",
  "cosmetics.rerollCost": "🎲 Nuevo aspecto (-{cost} 💎)",
  "cosmetics.themesLocked": "🔒 Temas de cueva (Crystal Kingdom)",
  "cosmetics.themesUnlockedAt": "Se desbloquea en Crystal Kingdom",

  // --- Goals ----------------------------------------------------------------
  "goals.unlocks": "Desbloquea: {unlock} · Bonus: {bonus} 🪨",
  "goals.achievements": "🏅 Logros",
  "goals.achievementsNote": "Bonos únicos — sin desbloqueos, solo confeti.",

  // --- Records ---------------------------------------------------------------
  "records.header":
    "Récords personales, guardados en tu partida — sobreviven a los gastos " +
    "y a los prestigio.",
  "records.session": "Esta sesión — desde que abriste la app.",
  "records.sessionMinerals": "Minerales extraídos",
  "records.sessionAnswers": "Ecuaciones resueltas",
  "records.sessionTime": "Tiempo en la mina",

  // --- Collection (compendium) --------------------------------------------------
  "collection.header":
    "Todo lo coleccionable de la mina — {owned} de {total} encontrados. " +
    "Todo se gana con gemas; nada de esto cuesta dinero real.",
  "collection.groupPickaxes": "Picos ({owned}/{total})",
  "collection.groupOutfits": "Trajes ({owned}/{total})",
  "collection.groupThemes": "Temas de cueva ({owned}/{total})",
  "collection.groupSkins": "Pieles ({owned}/{total})",
  "collection.groupBadges": "Insignias de logro ({owned}/{total})",
  "collection.equipped": "✓ equipado",
  "collection.earned": "✓ conseguida",

  // --- Legal section -----------------------------------------------------------
  "legal.heading": "Legal y privacidad",
  "legal.meta": "Versión {version} · Vigente {date}",

  // --- Rewarded ads panel -------------------------------------------------------
  "ads.a11y": "Anuncios recompensados",
  "ads.title":
    "🎬 Anuncios recompensados — mira un video, gana un bonus. Es opcional, " +
    "y cerrar antes solo significa sin bonus.",
  "ads.devSim":
    "⚠️ Compilación de desarrollo: los anuncios son simulados y no se " +
    "reproduce nada realmente.",
  "ads.gemRolls": "💎 Sorteo de gemas — +{count} 💎 por anuncio",
  "ads.leftToday": "{left} de {total} restantes hoy",
  "ads.backTomorrow": "Vuelve mañana.",
  "ads.comboSave": "🔥 Guardar un combo perdido",
  "ads.comboSaveDetail": "Restaura un combo de {combo} — expira en {time}",
  "ads.comboSaveNone": "Disponible justo después de perder un combo.",
  "ads.double": "🪨 Duplicar ganancias offline",
  "ads.doubleDetail": "Duplica tu último botín: +{count} 🪨",
  "ads.doubleNone": "Aún no hay botín offline para duplicar.",
  "ads.topUp": "⏱️ Recarga offline (+{hours}h)",
  "ads.topUpDetail":
    "El tope de 8h retuvo tu último botín — mira para ganar las próximas " +
    "{hours}h: +{count} 🪨",
  "ads.topUpNone": "Disponible cuando un botín offline alcance el tope de 8h.",
  "ads.cap": "Hasta {count} recompensas al día en total.",
  "ads.watching": "Reproduciendo…",
  "ads.watch": "Ver",

  // --- IAP panel (la tienda unificada: gemas + compras únicas) ------------------
  "iap.a11y": "Tienda",
  "iap.title":
    "🛍️ Tienda — compra cosméticos con gemas, o desbloquelos de forma " +
    "permanente con una compra única. Todo opcional: el juego sigue " +
    "siendo totalmente gratis y jugable sin nada de esto.",
  "iap.devSim":
    "⚠️ Compilación de desarrollo: las compras son simuladas y no hay " +
    "dinero de por medio.",
  "iap.devRealStoreActive":
    "⚠️ Compilación de desarrollo con facturación REAL de la tienda " +
    "activa: las compras usan la tienda real de este dispositivo.",
  "iap.realStoreToggle":
    "Facturación real de la tienda (APK de depuración: instala primero la " +
    "clave de licencia de Play en este dispositivo — ver " +
    "docs/store-integration.md §2.4)",
  "iap.alsoEarnable":
    "También se puede conseguir en el juego por {count} 💎 — comprar es " +
    "comodidad, no acceso.",
  "iap.oneTime": "Compra única: {price}",
  "iap.groupPickaxes": "Picos",
  "iap.groupOutfits": "Trajes",
  "iap.groupThemes": "Temas de cueva",
  "iap.equip": "Equipar",
  "iap.equipped": "✓ Equipado",
  "iap.groupSkin": "Pieles",
  "iap.skinTakeOff": "Quitar piel",
  "iap.groupSkinDetail":
    "Tus propios píxeles: sube una imagen de cuerpo y un sonido de balanceo (desbloqueo único).",
  // Personalización por minero (todo: "allow visual customization (iap
  // cosmetic) of hired miners individually"): los trajes comprados se
  // mueven gratis — el selector de portador elige sobre quién actúa una
  // tarjeta de traje.
  "iap.outfitsDetail":
    "Los trajes comprados se asignan gratis — dale a cada minero su propio aspecto en la mina.",
  "iap.wearerYou": "👤 Tú",
  "iap.wear": "Vestir",
  "iap.worn": "✓ Puesto",
  "iap.revert": "Revertir",
  "iap.skinUploadImage": "Subir imagen",
  "iap.skinUploadAudio": "Subir sonido",
  "iap.skinPickaxe": "Pico",
  "iap.skinUploadPickaxe": "Subir pico",
  "iap.skinClearPickaxe": "Borrar pico",
  "iap.skinSprites": "Arte de sprite",
  "iap.skinSpriteDefault": "Apariencia predeterminada",
  "iap.skinSoundSamples": "Sonidos de muestra",
  "iap.skinPickaxeSamples": "Picos de muestra",
  "iap.skinClear": "Borrar subidas",
  "iap.skinUploadsUnavailable":
    "Las subidas no están disponibles en esta plataforma",

  // --- UI compartida ------------------------------------------------------------
  "ui.close": "Cerrar",
  "ui.areYouSure": "¿Estás seguro?",
  "ui.confirm": "Confirmar",
  "ui.cancel": "Cancelar",
  "a11y.backspace": "Retroceso",
  "a11y.clearAnswer": "Borrar toda la respuesta",
  "a11y.submitAnswer": "Enviar respuesta",
  "a11y.holdToMine": "Mantén pulsado para minar",
  "a11y.gemPocket":
    "Bolsillo de minerales: toca para recoger +{bonus} minerales",
  "a11y.digit": "Dígito {d}",
  "a11y.decimalPoint": "Punto decimal",
  "a11y.decimalPointHint":
    "Solo un punto decimal, para respuestas con dinero como 22.40",
  "a11y.holdToClear": "Mantén pulsado para borrar toda la respuesta",
  "a11y.closeSettings": "Cerrar ajustes",
  "a11y.closeHint": "Cerrar la pista",
  "a11y.settings": "Ajustes",

  // --- Footer misc -------------------------------------------------------------------
  "inquiries.subject": "Mines of Doom — comentarios de un jugador",
  "a11y.inquiries":
    "Consultas — abre tu app de correo para contactar al desarrollador",
  "about.playStore": "📲 Play Store",
  "a11y.playStore":
    "Play Store — abre la ficha de la app en la tienda de Android",
  "share.achievement": "¡Obtuve «{name}» en Mines of Idle Doomath!",
  "a11y.shareAchievement": "Compartir logro {name}",
  "a11y.mute": "Silenciar sonido",
  "a11y.unmute": "Activar sonido",
};
