import styles from './Logo.module.css'

// The Scenic logo, drawn from public/brand/norbil-dark.svg. It is inline so the mark can move under
// the mouse and the letters can take the text colour, which changes with the night palette.
export function Logo({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      className={`${styles.logo} ${className ?? ''}`}
      viewBox="0 0 199.7998 48"
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <g className={styles.mark}>
        <circle cx="43" cy="8" r="6.5" fill="var(--sun)" />
        <path d="M2 34 20 6l10 15L36.3 12 58 34H46.7L36 19l-5.9 9L19.7 13 6 34Z" />
        <path d="M15 34 25 20l2.8 4.4-6 9.6z" />
        <path d="M36 24c6 7-11 7-9.8 12.4.9 3.9 10.3 4.3 10.5 10.2H50c-2-9.4-17.3-8.2-17.6-11.4C32 32 45 30 36 24Z" />
      </g>
      <g transform="translate(71.22619 35.478857) scale(0.017138571 -0.015942857)">
        <path transform="translate(0 0)" d="M140 0V1440H416L1042 480V1440H1318V0H1042L416 960V0Z" />
        <path transform="translate(1498 0)" d="M758 -30Q542 -30 385.5 64.0Q229 158 144.5 327.0Q60 496 60 720Q60 944 144.5 1113.0Q229 1282 385.5 1376.0Q542 1470 758 1470Q974 1470 1130.5 1376.0Q1287 1282 1371.5 1113.0Q1456 944 1456 720Q1456 496 1371.5 327.0Q1287 158 1130.5 64.0Q974 -30 758 -30ZM758 226Q895 224 986.0 285.0Q1077 346 1122.5 458.0Q1168 570 1168 720Q1168 870 1122.5 980.0Q1077 1090 986.0 1151.0Q895 1212 758 1214Q621 1216 530.0 1155.0Q439 1094 393.5 982.0Q348 870 348 720Q348 570 393.5 460.0Q439 350 530.0 289.0Q621 228 758 226Z" />
        <path transform="translate(3054 0)" d="M140 0V1440H748Q769 1440 804.5 1438.5Q840 1437 868 1432Q997 1412 1079.5 1347.0Q1162 1282 1201.0 1183.5Q1240 1085 1240 964Q1240 783 1150.0 654.5Q1060 526 868 496L748 488H412V0ZM952 0 668 586 948 640 1260 0ZM412 742H736Q757 742 782.0 744.0Q807 746 828 752Q883 767 913.0 802.5Q943 838 954.5 881.5Q966 925 966 964Q966 1003 954.5 1046.5Q943 1090 913.0 1125.5Q883 1161 828 1176Q807 1182 782.0 1184.0Q757 1186 736 1186H412Z" />
        <path transform="translate(4434 0)" d="M140 0V1440H716Q870 1440 965.0 1378.5Q1060 1317 1104.0 1224.0Q1148 1131 1148 1036Q1148 915 1093.5 835.0Q1039 755 944 728V778Q1079 750 1146.5 653.0Q1214 556 1214 436Q1214 307 1166.5 209.0Q1119 111 1022.0 55.5Q925 0 778 0ZM416 256H750Q805 256 848.0 279.5Q891 303 915.5 345.5Q940 388 940 446Q940 497 919.0 537.0Q898 577 855.5 600.5Q813 624 750 624H416ZM416 878H712Q758 878 794.0 894.0Q830 910 851.0 943.5Q872 977 872 1030Q872 1096 831.0 1141.0Q790 1186 712 1186H416Z" />
        <path transform="translate(5748 0)" d="M160 0V1440H432V0Z" />
        <path transform="translate(6380 0)" d="M160 0V1440H432V254H1052V0Z" />
      </g>
    </svg>
  )
}
