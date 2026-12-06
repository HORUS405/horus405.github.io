# Designing the AE27-HW ESP32-S3 USB-C Development Board: Power, ESD & Auto-Reset Architecture

> [!NOTE]
> **Hardware Engineering Documentation** — Documenting the verified schematic and PCB design of the `AE27-HW` ESP32-S3-MINI-1-N8 development board created in Altium Designer (`AE27-HW.PrjPcb` & `components.xlsx`).

## 1. Engineering Problem Statement

Off-the-shelf development boards often omit proper USB-C CC configuration resistors, lack transient voltage suppression (TVS) on exposed USB rails, or rely on under-rated linear regulators that brown out during Wi-Fi TX bursts.

The objective of the **AE27-HW** project was to design a compact, reliable custom PCB around the **ESP32-S3-MINI-1-N8** (`8MB SPI Flash`) module featuring:
1. Standards-compliant **24-pin USB Type-C** connectivity (`217179-0001`).
2. Dedicated **FT231XQ-R** Full-Speed USB-to-UART bridge with dual-NPN (`SS8050-G`) automatic bootloader entry (`DTR`/`RTS` $\rightarrow$ `EN`/`GPIO0`).
3. Low-dropout, high-current **3.3V / 1.5A LDO** (`TL1963A-33DCYR`) with multi-stage ceramic decoupling.
4. Dedicated **ESD protection** (`AQ3045-01ETG` TVS diode) and accessible 24-position 2.54mm GPIO headers.

## 2. System Subsystems & Design Decisions

### 2.1 USB-C Configuration Channel (`CC1` / `CC2`)

When connecting a custom board to a native USB-C host port (DFP) via a C-to-C cable, the host will not supply `VBUS` (`+5V`) unless the device (UFP) presents independent $5.1\text{ k}\Omega$ pull-down resistors ($R_d$) on both `CC1` and `CC2`.

- **Component Selected**: `AC0402FR-075K1L` (`5.1kΩ 1% 0402` SMD resistors, one per CC pin to `GND`).
- **USB D+/D- Series Termination**: `RC0402FR-0727RL` (`27Ω 1% 0402`) series resistors for impedance matching into the `FT231XQ-R` transceiver.

### 2.2 Power Regulation & Decoupling Tree

The ESP32-S3 RF stage can draw brief current spikes exceeding $500\text{ mA}$ during 2.4 GHz Wi-Fi transmission.
- **Regulator**: `TL1963A-33DCYR` (`SOT223-4`) delivering up to $1.5\text{ A}$ at $3.3\text{ V}$ with fast transient response.
- **Bulk & High-Frequency Decoupling**: Combination of `10µF` (`CL05A106MP8NUB8`), `4.7µF` (`CL05A475MQ5NUNC`), `1µF` (`CL05A105K1NRC`), and `0.1µF` (`CL05B104KB5NPNC`) `0402` ceramic capacitors placed immediately adjacent to the LDO and the `ESP32-S3-MINI-1-N8` `3V3` pin.

### 2.3 Automatic Bootloader Reset Logic (`DTR` / `RTS`)

To flash firmware via `esptool.py` without manually holding `BOOT` and pressing `RESET`, two `SS8050-G` NPN transistors (`SOT23-3`) form a cross-coupled truth table driven by `FT231XQ-R` `DTR#` and `RTS#`:

| `DTR#` | `RTS#` | `EN` (Reset) | `IO0` (Boot) | Operating State |
| :---: | :---: | :---: | :---: | :--- |
| `1` | `1` | `1` | `1` | Normal execution (Idle) |
| `0` | `0` | `1` | `1` | No reset (Prevents unintended reset when port opens) |
| `1` | `0` | `0` | `1` | Chip held in Reset (`EN = LOW`) |
| `0` | `1` | `1` | `0` | Bootloader strapping active (`IO0 = LOW`) |

## 3. Verified Bill of Materials (`components.xlsx`)

| Part Number | Description | Package | Role |
| :--- | :--- | :--- | :--- |
| `ESP32-S3-MINI-1-N8` | SMD Module ESP32-S3FN8 8MB SPI | Module | Primary MCU & 2.4GHz Radio |
| `FT231XQ-R` | IC USB Serial Full UART | `20-QFN` | USB 2.0 to UART Bridge |
| `TL1963A-33DCYR` | IC Reg Linear 3.3V 1.5A | `SOT223-4` | 3.3V Main Power Rail LDO |
| `217179-0001` | CONN RCP USB2.0 TYP C 24P SMD RA | SMD RA | USB-C Receptor |
| `AQ3045-01ETG` | TVS Diode 5.3VWM 12VC | `SOD882` | ESD Protection Clamping |
| `SS8050-G` | Transistor NPN 25V 1.5A | `SOT23-3` | Auto-Reset `DTR`/`RTS` Logic |
| `PTS645SH50SMTR92LFS` | Switch Tactile SPST-NO 0.05A 12V | SMD | Manual `EN` & `BOOT` Buttons |
| `AC0402FR-075K1L` | RES SMD 5.1K OHM 1% 1/16W | `0402` | USB-C `CC1` / `CC2` Pull-Downs |
| `RC0402FR-0727RL` | RES 27 OHM 1% 1/16W | `0402` | USB Differential Line Termination |

## 4. Key Engineering Lessons

- Keep the RF keep-out zone under the `ESP32-S3-MINI-1-N8` PCB antenna completely free of copper pours and signal traces across all layers.
- Route the USB `D+` and `D-` traces as a tight differential pair directly through the `AQ3045-01ETG` ESD protection pads and `27Ω` series resistors into the `FT231XQ-R`.
