var panel = new Panel
var panelScreen = panel.screen

// Нижняя плавающая панель высотой 44px
panel.location = "bottom"
panel.height = 44
panel.floating = true

// 1. Меню приложений (Kickoff)
var kickoff = panel.addWidget("org.kde.plasma.kickoff")
kickoff.currentConfigGroup = ["Shortcuts"]
kickoff.writeConfig("global", "Alt+F1")

// 2. Переключатель рабочих столов
panel.addWidget("org.kde.plasma.pager")

// 3. Панель задач (только иконки)
var tasks = panel.addWidget("org.kde.plasma.icontasks")
tasks.currentConfigGroup = ["General"]
tasks.writeConfig("launchers", "applications:org.kde.dolphin.desktop,applications:org.kde.konsole.desktop,applications:firefox.desktop")

// 4. Растяжка до правого края
panel.addWidget("org.kde.plasma.panelspacer")

// 5. Системный трей
panel.addWidget("org.kde.plasma.systemtray")

// 6. Часы с датой
var clock = panel.addWidget("org.kde.plasma.digitalclock")
clock.currentConfigGroup = ["Appearance"]
clock.writeConfig("showDate", "true")
clock.writeConfig("dateFormat", "isoDate")
