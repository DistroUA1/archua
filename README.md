# ArchUA

Кастомний дистрибутив та профіль на базі **Arch Linux** (`archiso`).  
A custom **Arch Linux** distribution and `archiso` profile.

---

## Особливості / Features

* **Вбудований інсталятор / Custom installer:** `archua-install`
* **Кастомна тема завантаження / Custom boot theme:** **Plymouth** та оформлення / styling for **SDDM / KDE Plasma / Hyprland / GNOME**
* **Утиліти / Utilities:** `fastfetch`, `choose-mirror`, `diagnosis-components`
* **Шаховий рушій / Chess engine:** **Stockfish**

---

## Завантаження / Download (v2026.12.31)

**UA:** Завантажте `part00`, `part01` та `SHA256SUMS` з розділу [Releases](../../releases), потім склейте та перевірте суму:  
**EN:** Download `part00`, `part01`, and `SHA256SUMS` from [Releases](../../releases), then merge and verify checksum:

```bash
cat archua-2026.12.31-x86_64.iso.part* > archua-2026.12.31-x86_64.iso
sha256sum -c SHA256SUMS
```

---

## Встановлення / Installation

### 1. Запис ISO на флешку / Flash ISO to USB
**Linux (`dd`):**
```bash
lsblk
sudo dd if=archua-2026.12.31-x86_64.iso of=/dev/sdX bs=4M status=progress oflag=sync
```
*(UA: замініть `/dev/sdX` на вашу флешку / EN: replace `/dev/sdX` with your USB drive)*

**Windows:**  
Використовуйте **Rufus** (режим DD) або **Ventoy**. / Use **Rufus** (DD mode) or **Ventoy**.

### 2. Завантаження / Boot
* **UA:** Перезавантажте ПК, відкрийте Boot Menu (`F12`, `F11`, `F8`, `Esc`) та виберіть флешку (UEFI, бажано вимкнути Secure Boot).
* **EN:** Reboot, open Boot Menu (`F12`, `F11`, `F8`, `Esc`), and boot from the USB drive (UEFI mode, disable Secure Boot if needed).

### 3. Мережа / Network (Wi-Fi)
Якщо немає Ethernet / If not using Ethernet:
```bash
iwctl
device list
station wlan0 scan
station wlan0 get-networks
station wlan0 connect "NETWORK_NAME"
exit
```
Перевірка / Test:
```bash
ping -c 3 archlinux.org
```

### 4. Запуск інсталятора / Run the installer
```bash
archua-install
```
* **UA:** Дотримуйтесь інструкцій на екрані (мова, диск, користувач, оточення), після завершення вийміть флешку та виконайте `reboot`.
* **EN:** Follow the on-screen prompts (language, disk partitioning, user setup, DE/WM), then remove the USB drive and run `reboot`.

---

## Збірка / Build Locally

```bash
sudo mkarchiso -v -w ~/archua-work -o ~/archua-out ~/archua
```
