# ArchUA

Кастомний дистрибутив та профіль на базі **Arch Linux** (archiso) / A custom **Arch Linux** distribution and archiso profile.

## Особливості / Features
- Вбудований інсталятор / Custom installer: `archua-install`
- Кастомна тема завантаження **Plymouth** та оформлення **SDDM** / **KDE Plasma** / **Hyprland** / **GNOME**
- Утиліти / Utilities: `fastfetch`, `choose-mirror`, `diagnosis-components`
- Шаховий рушій / Chess engine: **Stockfish**

## Завантаження / Download (v2026.12.31)
Завантажте `part00`, `part01` та `SHA256SUMS` з [Releases](https://github.com/DistroUA1/archua/releases/tag/v2026.12.31), потім склейте:

    cat archua-2026.12.31-x86_64.iso.part* > archua-2026.12.31-x86_64.iso
    sha256sum -c SHA256SUMS

## Збірка / Build Locally

    sudo mkarchiso -v -w ~/archua-work -o ~/archua-out ~/archua
