/* Markets Eye Standards — Real-Time 3D PBR WebGL Sovereign Medallion.
   Struck white platinum-silver with smooth precision-turned rim, horizontal guilloché
   inner field, engraved perimeter legend, and sculpted deep-ruby enamel Markets Eye Lion & Key crest. */
(() => {
  'use strict';

  const host = document.querySelector('[data-media-id="std-medallion"]');
  if (!host) return;

  // Verbatim Markets Eye heraldic Lion & Key SVG path (viewBox 0 0 65 68 from favicon.svg)
  const CREST_PATH = "M54.8685 60.3974L54.4997 60.674L54.1308 60.6777L53.0243 60.6593L52.685 60.3863L52.5043 59.2798L52.5522 58.5421L52.2866 58.2692L51.4272 59.2798L51.1506 60.3863L50.8113 60.674H49.7048L49.3359 60.5818L49.1257 60.0175V58.5421L48.9671 58.2913L48.5982 58.4241L48.211 58.911L47.7204 60.0175L47.6909 60.3863L47.4917 60.6593L46.0164 60.6482L45.7508 60.3863L45.8578 58.911L46.2598 57.8045L47.0344 56.698L48.2294 55.7943L48.5982 55.6578L48.9671 55.7242L49.7048 56.0451L50.8113 56.2738L52.2866 56.2406L52.4969 55.9603L52.5153 55.5914V52.2719L52.4489 51.903L52.2866 51.4863L51.549 51.0363L50.0736 50.8371L48.2294 50.2949L47.1229 51.4309L46.0164 52.0948L44.541 52.46L44.1943 52.2719L44.7217 50.4277L44.6332 48.9523L44.3455 48.2147L43.0509 46.0016L42.5567 44.8951L42.1288 43.4197L41.8854 41.5756L41.8891 40.8379L42.1841 38.9937L42.5604 37.8872L43.1357 36.7806L43.073 36.4118L42.6968 36.0946L42.328 35.9249L41.4059 35.6741L40.8526 35.5856L37.9019 35.5413L37.1642 35.3791L36.4966 34.9364L36.7954 34.634L37.9019 33.8705L38.7281 32.7234L39.0564 31.2481L38.8166 29.7727L38.6396 29.3891L38.2708 29.592L37.64 30.8792L37.0573 31.6169L36.0577 32.4357L35.32 32.8414L34.2135 33.225L32.7382 33.332L31.2628 33.7414L30.5251 34.0807L29.4186 34.7742L28.7178 35.3053L27.5744 36.5446L26.4679 38.3888L26.0991 38.7134L25.7302 38.5289L25.0479 37.8872L24.8118 37.5183L24.6237 36.777L24.2549 36.7106L23.8823 37.1495L22.0418 38.6765L20.1976 39.8199L18.7223 40.4137L17.6158 39.3551L16.5092 38.4921L15.0339 37.7433L13.5585 37.345L13.1823 37.1495L13.0569 36.7806L13.0606 36.043L13.2008 35.6741L13.5585 35.5118L14.2962 35.5192L14.6946 35.3053L14.2962 34.8737L13.1897 34.3537L13.0975 34.1988L13.0569 33.4611L13.1897 33.0148L13.5585 32.8377L14.2962 32.8488L14.6208 32.7234L14.4769 32.3546L14.2962 32.2144L13.1454 31.6169L13.0643 30.8792L13.245 30.5104L13.5585 30.3813L13.9274 30.3776L15.0339 30.5104L16.1404 30.8645L17.2469 31.5468L18.0436 32.3546L18.5084 33.0922L18.9583 34.1988L19.2055 34.5676L19.46 34.741L20.1976 34.6192L24.9925 32.0484L27.9433 30.2301L29.6805 29.035L29.9829 28.6662L30.4772 27.1908L31.1374 26.0843L32.0005 25.129L32.7382 24.4983L34.2135 23.6795L35.32 23.3365L36.7954 23.2147L38.2708 23.3475L39.3773 23.6979L40.4211 24.2401L41.4354 24.9778L42.1509 25.7155L43.1173 27.1908L43.7148 28.6662L49.6089 35.6741L52.6555 39.1043L54.4997 40.5612L55.2374 40.9043L55.975 41.0297L56.7127 40.8084L57.1221 40.469L57.5057 39.7314L57.4651 38.9937L57.1627 38.256L56.0783 36.7806L51.0695 30.8792L50.6379 30.1415L50.365 29.4039L50.3318 28.2973L50.5937 27.5597L53.4927 22.7648L53.9058 21.6582L54.0903 20.5517L54.0608 19.814L53.9022 19.0764L53.4116 17.9698L52.5559 16.4945L51.7555 14.6503L51.4494 13.5438L51.4236 12.4373L51.7703 11.3307L52.1649 10.5931L53.312 9.1177L54.4997 7.78619L57.4504 5.04941L59.6634 3.37119L60.0323 3.20521L60.4491 3.58512L60.888 5.06047L60.9507 6.16699L60.8806 7.27351L60.5855 8.38002L60.2646 9.1177L59.8589 9.85538L59.0032 10.9619L58.863 11.3307L59.4458 12.0684L59.7667 12.8061L59.8663 13.5438L59.8183 13.9126L59.6634 14.0786L58.5569 13.4073L58.1881 13.3225L57.0815 13.3704L56.3439 13.7393L55.5435 14.6503L55.3296 15.7568L55.5693 16.8633L55.975 17.4645L56.3439 17.8186L57.8192 18.7075L58.0332 19.0764L58.07 19.4452L58 19.814L57.5905 20.5517L53.7399 27.1908L53.5186 27.9285L53.4559 28.6662L53.7214 29.7727L54.1308 30.4255L54.4997 30.4809L60.2609 20.9206L60.4011 20.762L60.7699 21.0238L61.1498 22.0271L61.2716 22.7648L61.2273 23.8713L60.9507 24.9778L59.7298 27.1908L57.2807 31.2481L56.9377 31.9857L56.8787 32.3546L56.9119 33.4611L57.0299 33.8299L57.4504 34.4643L57.8192 34.7742L58.3024 34.1988L60.4011 30.7132L60.7699 30.5878L60.9691 30.8792L61.2384 31.6169L61.3638 32.3546L61.3343 33.8299L60.8917 35.3053L59.8515 37.1495L59.8368 37.5183L60.1023 38.256L60.213 38.9937L60.1097 40.469L59.4015 41.9444L58.7192 42.6821L58.1881 43.1173L57.4504 43.5488L56.3439 43.807L55.6062 43.8181L54.8685 43.6742L54.1308 43.4898L53.3932 43.1468L52.2866 42.4792L50.0736 40.6166L49.8597 40.8379L49.8228 41.2067L49.8929 43.0509L50.3023 44.5263L50.8113 45.441L51.7002 46.3705L52.2866 46.7688L53.3932 47.2594L54.4997 47.4364L55.6062 47.4475L56.7127 47.2741L57.4504 47.0381L57.6791 47.1081L57.8893 47.477L57.8487 48.2147L57.5242 49.3212L56.5578 50.7965L56.5652 51.1654L57.1147 52.6407L57.5168 54.1161L57.8856 57.0668L57.7602 57.4356L56.4508 58.1733L55.691 58.911L55.407 59.2798L54.8685 60.3974ZM16.5092 60.5376L16.1404 60.6814L13.9274 60.674L13.5585 60.4675L13.293 59.6487L12.8209 59.1913L12.452 59.0511L11.7143 59.0069L10.239 59.0364L10.0214 59.2798L9.94759 59.6487L9.70047 60.0175L9.13246 60.4343L8.76362 60.5228L8.39478 60.4527L8.02594 60.2425L7.52432 59.6487L7.46162 59.2798L7.28826 59.0659L6.91942 59.0179L5.44407 58.9958L4.70639 59.1544L4.2269 59.6487L3.96871 60.39L3.59987 60.6593L1.38684 60.6556L1.018 60.604L0.870461 60.3863L0.852019 54.4849L0.977424 54.1161L1.57125 53.7472L1.91796 53.3784L2.1909 52.6407L1.91059 51.903L1.75567 51.7186L0.903656 51.1654L0.855707 44.5263L1.018 44.3677L1.38684 44.3013L3.59987 44.3123L3.94658 44.5263L4.17157 45.2639L4.70639 45.8246L5.44407 46.009L7.28826 45.9352L7.4653 45.6328L7.35097 43.7886L6.98581 42.6821L6.44362 41.9444L6.3551 41.5756L7.02639 40.469L7.37678 39.3625L7.44686 38.6248L7.42842 29.7727L7.04852 28.2973L6.3551 27.1908L6.36616 26.822L6.66861 26.4531L7.05589 25.7155L7.42104 24.2401L7.28826 23.5246L6.84565 22.7648L6.05634 22.0271L5.07523 21.5439L4.33755 21.3964L3.23103 21.507L1.75567 22.4918L1.38684 21.9939L1.14709 21.2894L1.21348 20.1829L1.6524 19.4452L2.67777 18.7075L1.57125 17.2322L0.903656 16.1256L0.195485 14.2815L0 12.4373L0.132782 10.9619L0.579078 9.48654L1.58601 7.64235L2.49335 6.53583L2.90276 6.16699L3.59987 5.63217L5.07523 4.91294L5.18957 4.69163L5.02359 3.58512L5.1158 3.21628L5.44407 3.00973L6.18174 3.05768L6.55058 2.88432L6.85303 2.10976L7.5612 1.00324L8.39478 0.118028L8.76362 0L9.13246 0.151224L9.90702 1.00324L10.4197 1.74092L10.9767 2.92121L11.3455 3.06874L12.0832 3.0171L12.3967 3.21628L12.4483 3.58512L12.3008 4.69163L12.452 5.00884L13.1897 5.26333L13.9274 5.66168L14.9491 6.53583L15.908 7.64235L16.5572 8.74886L17.0367 9.85538L17.4166 11.3307L17.424 13.5438L17.0514 15.0191L16.3617 16.4945L14.8052 18.7075L15.7716 19.3862L16.2658 20.1829L16.3506 20.5517L16.3359 21.2894L16.2769 21.6582L16.0851 22.0271L15.7716 22.4623L15.4027 22.3295L15.0339 21.9717L14.2962 21.5328L13.5585 21.3927L12.452 21.5144L11.7143 21.8463L10.9619 22.3959L10.6078 22.8053L10.2168 23.5024L10.0804 24.2401L10.1763 24.9778L10.4308 25.7155L10.5894 26.0843L11.1316 26.822L11.1537 27.1908L10.4271 28.2973L10.0693 29.7727L10.0398 38.6248L10.1099 39.3625L10.4713 40.469L11.1648 41.5756L11.0762 41.9444L10.5082 42.6821L10.1357 43.7886L10.014 45.6328L10.239 45.9721L12.0832 46.0127L12.452 45.9389L12.9868 45.6328L13.3114 45.2639L13.5253 44.5263L13.9274 44.3123L16.1404 44.3013L16.5092 44.3787L16.642 44.5263L16.6494 50.7965L16.5092 51.2354L15.9855 51.5342L15.5835 51.903L15.3917 52.2719L15.34 52.6407L15.565 53.3784L15.9228 53.7472L16.5092 54.1161L16.6457 54.4849L16.642 60.0175L16.6162 60.3863L16.5092 60.5376ZM46.0164 26.265L45.6475 25.9405L44.6554 24.2401L43.8033 23.2959L42.6968 22.3148L40.8526 21.1935L39.7461 20.7656L38.2708 20.4263L36.7954 20.3415L35.32 20.4189L33.4758 20.8947L32.0005 21.5513L31.2628 22.0049L30.1563 22.9049L29.4186 23.6463L29.0203 23.8713L28.8358 23.5024L28.8063 23.1336L28.9096 22.0271L29.2121 21.2894L29.6473 20.5517L30.5251 19.5927L32.3693 18.2465L37.9019 15.5208L39.7461 14.3589L40.9375 13.1749L41.3506 12.4373L41.6309 11.3307L41.5903 10.7922L41.2989 9.85538L40.8526 9.37958L40.1149 10.9213L39.3773 12.0057L38.9974 12.4373L37.9019 13.2598L37.1642 13.6434L35.6889 14.0675L34.2135 13.7429L32.7382 13.8204L32.0005 14.1044L31.2628 14.5507L30.5251 15.2958L30.1563 15.1667L30.0272 14.6503L30.0641 13.9126L30.3112 13.1749L30.7575 12.4373L30.9235 11.3307L31.2628 11.0615L31.6316 11.493L32.0005 11.7512L32.3693 11.8619H33.4758L33.8447 11.7438L34.4606 11.3307L34.8074 10.9619L35.0619 10.5931L35.2168 9.85538L35.0323 9.1177L34.5824 8.65297L33.8447 8.25462L33.107 8.12184L32.3693 8.19192L31.805 8.38002L31.2628 8.78206L31.0931 9.1177L30.9161 9.85538L30.5251 9.6894L30.3407 9.48654L30.1342 8.74886L29.544 7.64235L29.319 6.90467L29.3707 6.16699L29.7063 5.42931L30.0567 5.06047L29.7875 4.75434L29.4186 4.79491L29.3116 4.69163L29.2157 4.32279L29.4739 3.95396L30.894 3.47815L31.6316 3.39701L33.107 3.43758L34.2135 3.64413L34.9549 3.21628L35.6889 2.99129L44.541 3.01342L44.7623 3.21628L44.8029 3.58512L44.6517 4.32279L44.2791 5.06047L43.4345 5.88298L41.9628 6.53583L42.044 6.90467L42.6968 7.26613L43.0657 7.28826L43.8033 7.04483L45.2787 6.03421L46.0164 5.70594L46.3852 5.71701L47.1229 5.942L47.4807 6.16699L47.8606 6.57271L48.2884 7.64235L48.3585 8.01119L48.2294 8.27675L47.8606 8.47223L47.1229 8.61977L46.3852 9.11401L45.9979 9.85538L45.9647 10.2242L46.3852 10.4381L47.1229 10.5156L48.2294 10.8697L48.9523 11.3307L49.2843 11.6996L49.5425 12.0684L49.7785 12.8061L49.8154 13.5438L49.513 14.6503L49.3359 14.7978L48.5982 14.1966L47.8606 13.7503L47.1229 13.4737L46.3852 13.363L46.0164 13.3999L45.2787 13.8093L44.8508 14.2815L44.6849 14.6503L44.9099 14.8532L45.2787 14.8863L46.3852 15.2921L47.1229 15.7347L48.0192 16.4945L48.6204 17.2322L49.1515 18.3387L49.2068 19.0764L49.122 20.1829L48.7495 21.2894L48.5982 21.5328L48.2294 21.7431L47.2372 20.1829L46.3852 19.1649L45.6475 18.4678L44.9099 17.9256L44.1722 17.5641L43.4345 17.3834L42.6968 17.3281L42.328 17.3981L41.5903 17.767L40.9707 18.3387L41.0924 18.7075L43.0657 19.7403L44.541 20.8468L45.2787 21.566L45.8688 22.3959L46.3483 23.5024L46.4996 24.2401L46.5032 24.9778L46.1602 26.0843L46.0164 26.265ZM29.7875 60.5745L29.4186 60.6704L27.9433 60.6556L27.6888 60.3863L27.5818 60.0175L27.5154 59.2798L27.6039 58.5421L27.2056 58.3245L26.6671 58.911L26.4679 59.2835L26.2982 59.6487L26.0991 60.5339L25.7302 60.6814L24.6237 60.674L24.2549 60.4675L24.1221 60.0175L24.111 58.5421L23.886 58.2618L23.2147 58.911L22.8643 59.6487L22.691 60.3863L22.4107 60.6704L20.9353 60.5818L20.8062 60.3863L20.8542 59.2798L21.1787 58.1733L21.673 57.2512L22.4107 56.4176L23.1483 55.8607L23.5172 55.6947L23.886 55.68L24.9925 56.1299L26.4679 56.4619L27.5744 56.4361L28.6809 56.2406L29.0793 55.9603L30.894 52.6075L31.0489 52.2719L31.0009 51.5342L30.1969 50.4277L29.7875 50.0183L28.3121 50.8519L27.9433 50.9588L26.8367 51.0547L26.479 50.7965L27.3125 49.3212L27.6482 48.2147L27.8769 45.2639L28.1978 44.1574L28.9207 42.6821L29.7875 41.4243L31.0747 40.1002L31.6316 39.6797L33.107 38.8129L33.8447 38.5142L35.32 38.1011L36.7954 37.9462L39.0084 38.0494L39.2445 38.256L38.8351 40.469L38.8129 41.9444L38.9347 43.0509L39.3773 44.5668L39.2445 44.8951L37.5331 45.1976L36.7954 45.5111L36.1241 46.0016L35.6889 46.4405L35.2278 47.1081L34.9291 48.2147L35.1688 49.3212L35.6889 50.0847L36.4266 50.5974L37.9019 50.8887L38.0052 51.1654L37.4999 51.903L36.7696 52.6407L35.6889 53.1608L34.5824 53.3932L34.468 53.7472L34.4606 54.8538L34.2873 56.3291L33.948 57.4356L33.4758 58.3393L33.107 58.4573L32.3693 58.4942L31.2628 58.8594L30.3776 59.6487L29.7875 60.5745ZM9.50498 20.9206L10.239 20.5702L11.2422 19.814L12.0832 18.9141L12.6254 17.9698L12.8983 17.2322L13.0495 16.1256L12.9684 14.6503L12.8245 14.2815L12.8135 13.9126L14.1597 12.8061L14.665 12.0315L14.8015 11.6996L14.9011 10.9619L14.7093 9.85538L13.9274 8.75624L13.1897 8.36896L12.8209 8.26937L12.0905 8.38002L11.7143 8.53494L11.4672 8.74886L11.2643 9.1177L11.2238 9.48654L11.3971 9.85538L10.9767 10.1873L9.87014 10.014L9.26524 9.48654L8.76362 8.74886L8.23618 9.48654L7.6571 9.98816L6.55058 10.2132L6.10798 9.85538L6.2592 9.48654L6.19281 9.1177L6.01946 8.74886L5.81291 8.57182L5.07523 8.28044L4.33755 8.33945L3.59987 8.73411L3.23103 9.06975L2.76629 9.85538L2.59294 10.9619L2.69253 11.6996L2.84006 12.0684L3.33799 12.8061L4.62893 13.9126L4.42238 15.7568L4.59942 17.2322L5.02728 18.3387L5.88299 19.4452L6.91942 20.3562L8.06282 20.9206L8.24724 20.5517L8.25462 19.0764L8.15872 18.3387L7.82308 17.601L6.77558 16.1256L6.62435 15.388L6.83459 14.6503L8.39478 12.3414L8.76362 12.1532L9.13246 12.4041L10.6668 14.6503L10.8217 15.0191L10.8476 15.7568L10.7185 16.1256L9.71891 17.601L9.36483 18.3387L9.25786 19.0764L9.26155 20.5517L9.50498 20.9206ZM21.673 27.0101L21.3042 26.9105L21.2451 26.822L21.5033 24.9778L21.9607 23.5024L23.2811 20.9206L23.5762 19.4452V18.3387L23.2221 16.8633L22.8791 16.1256L22.0418 15.0523L20.6956 13.9126L20.6144 13.5438L20.8357 12.4373L21.0755 12.0684L21.3042 11.8803L22.4107 11.5299L22.6135 11.3307L22.4107 11.1574L21.673 10.8586L21.3042 10.8734L20.9353 10.7443L20.8099 10.5931L20.5443 9.48654L20.9353 9.19147L21.673 8.93697L21.898 8.74886L21.3042 8.36896L20.9353 8.28413L20.1976 8.30995L19.8288 8.19192L19.0948 7.27351L19.0358 6.90467L19.46 6.50632L20.1976 6.08585L21.3042 5.70225L22.0418 5.64693L22.7795 5.67643L23.886 6.01208L24.6237 6.41411L24.9999 6.90467L24.8561 9.85538L24.9741 11.3307L25.2286 12.8061L25.6269 14.2815L26.0364 15.388L26.7076 16.8633L27.3605 17.9698L27.5818 18.7075L26.7408 20.5517L26.3241 22.0271L26.0659 23.8713L26.0622 25.7155L25.9626 26.0843L25.7302 26.2208L24.2549 26.1101L23.1483 26.313L21.673 27.0101ZM12.5922 56.698L13.3667 56.3291L13.7134 55.9603L14.1007 55.2226L14.1597 51.1654L14.0675 49.69L13.636 48.9523L12.8209 48.3843L11.7143 48.2036L10.239 48.2774L10.0214 48.5835L10.014 48.9523L10.0177 51.5342L10.239 51.8772L10.6078 51.8514L10.9767 51.6485L11.3455 51.2981L11.7143 51.1875L12.0832 51.3461L13.1897 52.1981L13.4479 52.6407L13.1897 53.0981L11.7143 54.1493L11.3455 54.0054L10.9767 53.6587L10.6078 53.4743L10.239 53.4669L9.99185 53.7472L9.99554 56.3291L10.239 56.7385L12.0832 56.7828L12.5922 56.698ZM7.29564 56.698L7.48006 56.3291L7.46899 53.7472L7.28826 53.4854L6.91942 53.4706L6.55058 53.6218L6.18174 53.9649L5.81291 54.1345L5.44407 53.987L4.33755 53.1313L3.99822 52.6407L4.33755 52.1649L5.44407 51.3055L5.81291 51.1875L6.91942 51.8514L7.28826 51.8625L7.46162 51.5342L7.4653 48.5835L7.28826 48.2774L6.91942 48.2257L5.44407 48.2147L4.70639 48.3696L3.96871 48.8343L3.41914 49.69L3.31955 50.7965L3.38963 55.2226L3.5261 55.5914L3.96871 56.1668L4.70639 56.6611L6.18174 56.7828L7.29564 56.698ZM8.94066 6.90467L9.8812 5.79815L10.0988 5.42931V5.06047L9.5013 4.17157L8.76362 3.44496L8.39478 3.66995L7.55383 4.69163L7.38047 5.06047L7.3399 5.42931L8.39478 6.80877L8.76362 7.01901L8.94066 6.90467ZM2.57081 15.7568L3.23103 15.3622L3.41176 15.0191L3.38594 14.2815L2.86219 13.7356L2.49335 13.647L2.12451 13.6876L1.75567 13.8352L1.43847 14.2815L1.29463 14.6503L1.35364 15.0191L1.75567 15.5576L2.12451 15.7384L2.57081 15.7568ZM15.1777 15.7568L15.4027 15.7125L15.897 15.388L16.0961 15.0191L16.1625 14.6503L16.0593 14.2815L15.7716 13.9126L15.4027 13.7024L15.0339 13.636L14.665 13.7208L14.2962 13.9753L14.097 14.2815L14.0306 14.6503L14.0602 15.0191L14.2962 15.4285L14.665 15.6757L15.1777 15.7568ZM35.5709 6.16699L36.0577 5.92725L37.2343 5.06047L36.7954 4.67319L35.32 4.21952L34.9512 4.21214L34.8184 4.32279L34.7447 5.42931L35.0692 6.16699L35.32 6.30346L35.5709 6.16699Z";

  const canvas = document.createElement('canvas');
  canvas.className = 'std-gl-canvas';
  canvas.setAttribute('aria-label', 'Interactive 3D Markets Eye Standards medallion');
  host.appendChild(canvas);

  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
  if (!gl) return;

  // ── Procedural deterministic noise for struck metallic micro-patina ──
  const hash2 = (x, y) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  };
  const vnoise = (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy), b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  };
  const fbm = (x, y) => {
    let v = 0, a = 0.5;
    for (let i = 0; i < 4; i++) {
      v += a * vnoise(x, y);
      x *= 2.07; y *= 2.07; a *= 0.5;
    }
    return v;
  };

  // Draw text along an arc cleanly
  function drawArcText(ctx, text, cx, cy, r, startAngle, endAngle, flipBottom, fillStyle) {
    ctx.save();
    ctx.fillStyle = fillStyle;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const chars = [...text];
    const step = chars.length > 1 ? (endAngle - startAngle) / (chars.length - 1) : 0;
    for (let i = 0; i < chars.length; i++) {
      const ang = startAngle + step * i;
      ctx.save();
      ctx.translate(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
      ctx.rotate(flipBottom ? ang - Math.PI / 2 : ang + Math.PI / 2);
      ctx.fillText(chars[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  // Bake high-resolution 1024x1024 relief + patina + enamel mask + AO textures
  function bakeObverseTexture() {
    const S = 1024, C = S / 2;
    const heightC = document.createElement('canvas');
    heightC.width = heightC.height = S;
    const h = heightC.getContext('2d');

    // Base recessed metallic field
    h.fillStyle = 'rgb(112,112,112)';
    h.fillRect(0, 0, S, S);

    // 1. Fine horizontal guilloché striations inside central disc (r <= 318)
    h.save();
    h.beginPath();
    h.arc(C, C, 318, 0, Math.PI * 2);
    h.clip();
    h.fillStyle = 'rgb(104,104,104)';
    h.fillRect(0, 0, S, S);
    for (let y = C - 318; y <= C + 318; y += 5.5) {
      h.fillStyle = 'rgb(138,138,138)';
      h.fillRect(C - 320, y, 640, 2.2);
      h.fillStyle = 'rgb(92,92,92)';
      h.fillRect(C - 320, y + 2.4, 640, 1.3);
    }
    h.restore();

    // 2. Stepped architectural bezel rings + delicate beaded filigree pearl ring
    const ring = (rad, width, val, blur = 2) => {
      h.save();
      h.strokeStyle = `rgb(${val},${val},${val})`;
      h.lineWidth = width;
      h.shadowColor = `rgb(${val},${val},${val})`;
      h.shadowBlur = blur;
      h.beginPath();
      h.arc(C, C, rad, 0, Math.PI * 2);
      h.stroke();
      h.restore();
    };
    ring(492, 26, 224, 5);   // heavy raised outer lip
    ring(470, 5, 86, 2);     // inner chamfer groove
    ring(454, 7, 198, 2);    // outer filigree boundary
    ring(420, 4, 184, 1.5);  // inner filigree boundary
    ring(322, 6, 192, 2);    // guilloché field frame ring
    ring(313, 3, 80, 1);     // crisp recessed frame groove

    // Beaded sovereign filigree dots between r=426 and r=448 (108 beads)
    const beads = 108;
    for (let i = 0; i < beads; i++) {
      const a = (i / beads) * Math.PI * 2;
      const bx = C + Math.cos(a) * 437;
      const by = C + Math.sin(a) * 437;
      const g = h.createRadialGradient(bx, by, 0, bx, by, 7.2);
      g.addColorStop(0, 'rgb(232,232,232)');
      g.addColorStop(0.6, 'rgb(186,186,186)');
      g.addColorStop(1, 'rgba(112,112,112,0)');
      h.fillStyle = g;
      h.beginPath();
      h.arc(bx, by, 7.2, 0, Math.PI * 2);
      h.fill();
    }

    // 3. Raised circumferential engraved legend (Image 3 & 4 inspired)
    const drawLegend = (blur, col) => {
      h.save();
      h.font = '500 44px "Georgia", "Times New Roman", serif';
      h.shadowColor = col;
      h.shadowBlur = blur;
      drawArcText(h, 'MARKETS EYE', C, C, 370, -Math.PI * 0.78, -Math.PI * 0.22, false, col);
      drawArcText(h, 'MUNDUS COGNOSCET', C, C, 372, Math.PI * 0.85, Math.PI * 0.15, true, col);
      // Two cardinal diamond/dot dividers at 9 o'clock and 3 o'clock
      for (const ang of [Math.PI, 0]) {
        const px = C + Math.cos(ang) * 371;
        const py = C + Math.sin(ang) * 371;
        h.fillStyle = col;
        h.beginPath();
        h.arc(px, py, 6.5, 0, Math.PI * 2);
        h.fill();
      }
      h.restore();
    };
    drawLegend(6, 'rgb(168,168,168)');
    drawLegend(2.2, 'rgb(218,218,218)');
    drawLegend(0, 'rgb(236,236,236)');

    // 4. Sculpted domed 3D Markets Eye Lion & Key crest (height + separate crisp enamel mask!)
    const crestMaskC = document.createElement('canvas');
    crestMaskC.width = crestMaskC.height = S;
    const cm = crestMaskC.getContext('2d');
    const path = new Path2D(CREST_PATH);

    const drawCrest = (ctx, scale, blur, fill, strokeW, strokeCol) => {
      ctx.save();
      ctx.translate(C - 31.2 * scale, C - 31.5 * scale);
      ctx.scale(scale, scale);
      if (blur > 0) {
        ctx.shadowColor = fill;
        ctx.shadowBlur = blur;
      }
      if (strokeW > 0) {
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = strokeW;
        ctx.lineJoin = 'round';
        ctx.stroke(path);
      }
      ctx.fillStyle = fill;
      ctx.fill(path, 'evenodd');
      ctx.restore();
    };

    const CREST_SCALE = 7.45;
    // Recessed gold collar moat right outside crest for razor-crisp separation
    drawCrest(h, CREST_SCALE, 9, 'rgb(62,62,62)', 1.9, 'rgb(62,62,62)');
    // Sculpted high-curvature pillow dome for liquid glass-enamel specular highlights
    drawCrest(h, CREST_SCALE, 14, 'rgb(156,156,156)', 0.4, 'rgb(156,156,156)');
    drawCrest(h, CREST_SCALE, 9, 'rgb(198,198,198)', 0, '');
    drawCrest(h, CREST_SCALE, 4.5, 'rgb(232,232,232)', 0, '');
    drawCrest(h, CREST_SCALE, 1.8, 'rgb(252,252,252)', 0, '');

    // Crisp enamel material mask (1 = glossy ruby glass enamel, 0 = antique gold)
    cm.fillStyle = '#000';
    cm.fillRect(0, 0, S, S);
    drawCrest(cm, CREST_SCALE, 1.4, '#fff', 0, '');

    // Combine into packed RGBA texture:
    // R = sculpted height + struck metal micro-patina
    // G = roughness/patina variation
    // B = ruby enamel material mask
    // A = cavity ambient occlusion
    const hData = h.getImageData(0, 0, S, S).data;
    const mData = cm.getImageData(0, 0, S, S).data;
    const out = new Uint8Array(S * S * 4);

    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const idx = (y * S + x) * 4;
        const baseH = hData[idx] / 255;
        const enamel = mData[idx] / 255;
        const nx = (x - C) / C, ny = (y - C) / C;
        const r = Math.hypot(nx, ny);

        // Struck metal patina & micro-hammered wear (stronger on gold field, zero on glossy glass enamel)
        const nCoarse = fbm(nx * 6.5 + 3.1, ny * 6.5 + 1.7);
        const nFine = fbm(nx * 28.0 + 11.4, ny * 28.0 + 7.2);
        const scratch = Math.sin((nx * 190 + ny * 35) + nCoarse * 8.0) * 0.5 + 0.5;
        const microPit = nFine < 0.24 ? (0.24 - nFine) * 0.65 : 0.0;

        // Enamel gets subtle internal convex dome polish + tiny height boost
        let finalH = baseH;
        if (enamel < 0.5) {
          finalH += (nCoarse - 0.5) * 0.042 + (nFine - 0.5) * 0.022 - microPit * 0.14;
        } else {
          finalH = Math.min(1.0, baseH + 0.03 * enamel);
        }

        // Roughness channel: brushed antique gold ~0.30-0.54; enamel smooth ~0.08
        const roughGold = 0.28 + nCoarse * 0.20 + scratch * 0.06 + microPit * 0.35;
        const rough = roughGold * (1 - enamel) + 0.07 * enamel;

        // Cavity AO: lower heights + inner lip grooves darken realistically
        const ao = Math.max(0.25, Math.min(1.0, 0.55 + baseH * 0.52 - (r > 0.89 && r < 0.94 ? 0.14 : 0)));

        out[idx] = Math.max(0, Math.min(255, Math.round(finalH * 255)));
        out[idx + 1] = Math.max(0, Math.min(255, Math.round(rough * 255)));
        out[idx + 2] = Math.round(enamel * 255);
        out[idx + 3] = Math.round(ao * 255);
      }
    }
    return createTexture(out, S);
  }

  function bakeReverseTexture() {
    const S = 1024, C = S / 2;
    const hC = document.createElement('canvas');
    hC.width = hC.height = S;
    const h = hC.getContext('2d');
    h.fillStyle = 'rgb(112,112,112)';
    h.fillRect(0, 0, S, S);

    // Concentric precision standard gauge rings
    const ring = (rad, w, v, b = 1.5) => {
      h.save();
      h.strokeStyle = `rgb(${v},${v},${v})`;
      h.lineWidth = w;
      h.shadowColor = `rgb(${v},${v},${v})`;
      h.shadowBlur = b;
      h.beginPath();
      h.arc(C, C, rad, 0, Math.PI * 2);
      h.stroke();
      h.restore();
    };
    ring(492, 26, 224, 5);
    ring(468, 5, 84, 2);
    ring(442, 4, 190, 1.5);
    ring(326, 4, 186, 1.5);
    ring(230, 3, 178, 1);
    ring(146, 2.5, 172, 1);

    // Degree tick marks around outer gauge (72 ticks)
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2;
      const major = i % 6 === 0;
      const r0 = major ? 286 : 302;
      const r1 = 318;
      h.strokeStyle = major ? 'rgb(218,218,218)' : 'rgb(164,164,164)';
      h.lineWidth = major ? 3.5 : 1.8;
      h.beginPath();
      h.moveTo(C + Math.cos(a) * r0, C + Math.sin(a) * r0);
      h.lineTo(C + Math.cos(a) * r1, C + Math.sin(a) * r1);
      h.stroke();
    }

    // Center isometric canonical standard cube & axis crosshairs
    h.save();
    h.strokeStyle = 'rgb(230,230,230)';
    h.lineWidth = 4.5;
    h.shadowColor = 'rgb(210,210,210)';
    h.shadowBlur = 2.5;
    const R = 108;
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 3;
      pts.push([C + Math.cos(a) * R, C + Math.sin(a) * R]);
    }
    h.beginPath();
    pts.forEach((p, i) => (i ? h.lineTo(p[0], p[1]) : h.moveTo(p[0], p[1])));
    h.closePath();
    h.stroke();
    for (const i of [0, 2, 4]) {
      h.beginPath();
      h.moveTo(C, C);
      h.lineTo(pts[i][0], pts[i][1]);
      h.stroke();
    }
    // Crosshair axes
    h.lineWidth = 2;
    h.strokeStyle = 'rgb(174,174,174)';
    h.beginPath();
    h.moveTo(C - 210, C); h.lineTo(C + 210, C);
    h.moveTo(C, C - 210); h.lineTo(C, C + 210);
    h.stroke();
    h.restore();

    // Reverse perimeter legend
    h.save();
    h.font = '500 34px "Georgia", "Times New Roman", serif';
    h.shadowColor = 'rgb(220,220,220)';
    h.shadowBlur = 2;
    drawArcText(h, 'OPEN ENTERPRISE CONTEXT', C, C, 384, -Math.PI * 0.83, -Math.PI * 0.17, false, 'rgb(228,228,228)');
    drawArcText(h, 'INDEPENDENT BY DESIGN', C, C, 386, Math.PI * 0.82, Math.PI * 0.18, true, 'rgb(228,228,228)');
    h.font = '500 26px monospace';
    h.textAlign = 'center';
    h.textBaseline = 'middle';
    h.fillStyle = 'rgb(225,225,225)';
    h.fillText('STD-01', C, C + 178);
    h.restore();

    const hData = h.getImageData(0, 0, S, S).data;
    const out = new Uint8Array(S * S * 4);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const idx = (y * S + x) * 4;
        const nx = (x - C) / C, ny = (y - C) / C;
        const baseH = hData[idx] / 255;
        const nC = fbm(nx * 7 + 5.2, ny * 7 + 2.4);
        const nF = fbm(nx * 30 + 2.1, ny * 30 + 8.9);
        const finalH = baseH + (nC - 0.5) * 0.036 + (nF - 0.5) * 0.018;
        const rough = 0.34 + nC * 0.18;
        const ao = Math.max(0.3, Math.min(1.0, 0.54 + baseH * 0.5));
        out[idx] = Math.max(0, Math.min(255, Math.round(finalH * 255)));
        out[idx + 1] = Math.round(rough * 255);
        out[idx + 2] = 0;
        out[idx + 3] = Math.round(ao * 255);
      }
    }
    return createTexture(out, S);
  }

  function createTexture(bytes, size) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }

  // ── Build real 3D Coin Geometry (front disc + back disc + smooth lathe-turned rim + chamfers) ──
  function buildCoinMesh() {
    const SEG = 240;      // Silky-smooth circular perimeter with zero serrated teeth
    const R = 1.0;
    const HALF_T = 0.072;
    const CHAMFER = 0.024;
    const R_IN = R - CHAMFER;

    const pos = [], norm = [], uv = [], part = [];
    // part: 0 = obverse face, 1 = reverse face, 2 = smooth lathe-turned metallic edge/chamfer
    const pushV = (px, py, pz, nx, ny, nz, u, v, pId) => {
      pos.push(px, py, pz);
      norm.push(nx, ny, nz);
      uv.push(u, v);
      part.push(pId);
    };

    // Obverse face disc (z = +HALF_T)
    for (let i = 0; i < SEG; i++) {
      const a0 = (i / SEG) * Math.PI * 2;
      const a1 = ((i + 1) / SEG) * Math.PI * 2;
      const c0 = Math.cos(a0), s0 = Math.sin(a0);
      const c1 = Math.cos(a1), s1 = Math.sin(a1);
      pushV(0, 0, HALF_T, 0, 0, 1, 0.5, 0.5, 0);
      pushV(c0 * R_IN, s0 * R_IN, HALF_T, 0, 0, 1, 0.5 + c0 * 0.495, 0.5 - s0 * 0.495, 0);
      pushV(c1 * R_IN, s1 * R_IN, HALF_T, 0, 0, 1, 0.5 + c1 * 0.495, 0.5 - s1 * 0.495, 0);
    }

    // Reverse face disc (z = -HALF_T, mirrored U so text reads left-to-right when flipped)
    for (let i = 0; i < SEG; i++) {
      const a0 = (i / SEG) * Math.PI * 2;
      const a1 = ((i + 1) / SEG) * Math.PI * 2;
      const c0 = Math.cos(a0), s0 = Math.sin(a0);
      const c1 = Math.cos(a1), s1 = Math.sin(a1);
      pushV(0, 0, -HALF_T, 0, 0, -1, 0.5, 0.5, 1);
      pushV(c1 * R_IN, s1 * R_IN, -HALF_T, 0, 0, -1, 0.5 - c1 * 0.495, 0.5 - s1 * 0.495, 1);
      pushV(c0 * R_IN, s0 * R_IN, -HALF_T, 0, 0, -1, 0.5 - c0 * 0.495, 0.5 - s0 * 0.495, 1);
    }

    // Smooth front chamfer, smooth cylindrical wall, and smooth back chamfer
    const zF = HALF_T, zFC = HALF_T - CHAMFER * 0.85;
    const zBC = -zFC, zB = -HALF_T;

    for (let i = 0; i < SEG; i++) {
      const a0 = (i / SEG) * Math.PI * 2;
      const a1 = ((i + 1) / SEG) * Math.PI * 2;
      const c0 = Math.cos(a0), s0 = Math.sin(a0);
      const c1 = Math.cos(a1), s1 = Math.sin(a1);
      const u0 = i / SEG, u1 = (i + 1) / SEG;

      // Smooth front bevel ring (softly blended normals for liquid metallic catchlight)
      const fnz = 0.72, fnr = 0.694;
      pushV(c0 * R_IN, s0 * R_IN, zF, c0 * 0.35, s0 * 0.35, 0.936, u0, 0, 2);
      pushV(c0 * R, s0 * R, zFC, c0 * fnr, s0 * fnr, fnz, u0, 0.16, 2);
      pushV(c1 * R, s1 * R, zFC, c1 * fnr, s1 * fnr, fnz, u1, 0.16, 2);

      pushV(c0 * R_IN, s0 * R_IN, zF, c0 * 0.35, s0 * 0.35, 0.936, u0, 0, 2);
      pushV(c1 * R, s1 * R, zFC, c1 * fnr, s1 * fnr, fnz, u1, 0.16, 2);
      pushV(c1 * R_IN, s1 * R_IN, zF, c1 * 0.35, s1 * 0.35, 0.936, u1, 0, 2);

      // Smooth precision-turned cylinder wall
      pushV(c0 * R, s0 * R, zFC, c0, s0, 0, u0, 0.16, 2);
      pushV(c0 * R, s0 * R, zBC, c0, s0, 0, u0, 0.84, 2);
      pushV(c1 * R, s1 * R, zBC, c1, s1, 0, u1, 0.84, 2);

      pushV(c0 * R, s0 * R, zFC, c0, s0, 0, u0, 0.16, 2);
      pushV(c1 * R, s1 * R, zBC, c1, s1, 0, u1, 0.84, 2);
      pushV(c1 * R, s1 * R, zFC, c1, s1, 0, u1, 0.16, 2);

      // Smooth back bevel ring
      pushV(c0 * R, s0 * R, zBC, c0 * fnr, s0 * fnr, -fnz, u0, 0.84, 2);
      pushV(c0 * R_IN, s0 * R_IN, zB, c0 * 0.35, s0 * 0.35, -0.936, u0, 1, 2);
      pushV(c1 * R_IN, s1 * R_IN, zB, c1 * 0.35, s1 * 0.35, -0.936, u1, 1, 2);

      pushV(c0 * R, s0 * R, zBC, c0 * fnr, s0 * fnr, -fnz, u0, 0.84, 2);
      pushV(c1 * R_IN, s1 * R_IN, zB, c1 * 0.35, s1 * 0.35, -0.936, u1, 1, 2);
      pushV(c1 * R, s1 * R, zBC, c1 * fnr, s1 * fnr, -fnz, u1, 0.84, 2);
    }

    return {
      count: pos.length / 3,
      pos: new Float32Array(pos),
      norm: new Float32Array(norm),
      uv: new Float32Array(uv),
      part: new Float32Array(part),
    };
  }

  // ── Shaders: Cook-Torrance GGX Struck Antique Gold + Ruby Enamel Clearcoat ──
  const VS = `
    attribute vec3 aPos;
    attribute vec3 aNorm;
    attribute vec2 aUv;
    attribute float aPart;
    uniform mat4 uProj;
    uniform mat4 uModel;
    uniform mat3 uNormalMat;
    varying vec3 vWorldPos;
    varying vec3 vNormal;
    varying vec2 vUv;
    varying float vPart;
    varying vec3 vTangent;
    varying vec3 vBitangent;
    void main() {
      vec4 wp = uModel * vec4(aPos, 1.0);
      vWorldPos = wp.xyz;
      vNormal = normalize(uNormalMat * aNorm);
      // Consistent tangent basis for front/back heightmap relief normals
      vec3 localT = aPart < 0.5 ? vec3(1.0, 0.0, 0.0) : vec3(-1.0, 0.0, 0.0);
      vec3 localB = vec3(0.0, -1.0, 0.0);
      vTangent = normalize(uNormalMat * localT);
      vBitangent = normalize(uNormalMat * localB);
      vUv = aUv;
      vPart = aPart;
      gl_Position = uProj * wp;
    }
  `;

  const FS = `
    precision highp float;
    uniform sampler2D uFrontMap;
    uniform sampler2D uBackMap;
    uniform vec3 uCamPos;
    uniform float uTime;
    varying vec3 vWorldPos;
    varying vec3 vNormal;
    varying vec2 vUv;
    varying float vPart;
    varying vec3 vTangent;
    varying vec3 vBitangent;

    const float PI = 3.14159265;

    float D_GGX(float NoH, float a) {
      float a2 = a * a;
      float d = (NoH * NoH) * (a2 - 1.0) + 1.0;
      return a2 / (PI * d * d + 1e-5);
    }
    float G_Schlick(float NoV, float NoL, float k) {
      return (NoV / (NoV * (1.0 - k) + k)) * (NoL / (NoL * (1.0 - k) + k));
    }
    vec3 F_Schlick(float cosT, vec3 F0) {
      return F0 + (1.0 - F0) * pow(clamp(1.0 - cosT, 0.0, 1.0), 5.0);
    }

    // Luxury watch-studio softbox + negative-fill procedural environment
    vec3 sampleStudioEnv(vec3 R, float rough) {
      float y = R.y;
      float x = R.x;
      float z = R.z;
      // Overhead softbox strip
      float topBox = smoothstep(0.28, 0.88, y) * smoothstep(-0.3, 0.6, z + 0.35);
      // Raking key softbox sweeping gently
      float sweep = sin(uTime * 0.42) * 0.48;
      vec3 keyDir = normalize(vec3(0.55 + sweep, 0.58, 0.65));
      float keyBox = pow(max(dot(R, keyDir), 0.0), mix(18.0, 2.5, rough));
      // Cool platinum rim strip at left-rear
      vec3 rimDir = normalize(vec3(-0.82, 0.32, 0.42));
      float rimBox = pow(max(dot(R, rimDir), 0.0), mix(14.0, 2.2, rough));
      // Subtle horizon reflection band
      float band = exp(-abs(y + 0.14) * mix(9.0, 2.2, rough)) * 0.35;

      vec3 col = vec3(0.032, 0.033, 0.036);
      col += vec3(1.06, 1.07, 1.10) * topBox * 0.84;
      col += vec3(1.32, 1.33, 1.36) * keyBox * 1.18;
      col += vec3(0.92, 0.96, 1.04) * rimBox * 0.86;
      col += vec3(0.84, 0.86, 0.90) * band;
      return col;
    }

    vec3 evalLight(vec3 N, vec3 V, vec3 L, vec3 lCol, vec3 albedo, float metallic, float rough) {
      vec3 H = normalize(V + L);
      float NoL = max(dot(N, L), 0.0);
      float NoV = max(dot(N, V), 0.001);
      float NoH = max(dot(N, H), 0.0);
      float HoV = max(dot(H, V), 0.0);
      if (NoL <= 0.0) return vec3(0.0);
      float a = max(rough * rough, 0.004);
      float k = (rough + 1.0) * (rough + 1.0) / 8.0;
      vec3 F0 = mix(vec3(0.04), albedo, metallic);
      float D = D_GGX(NoH, a);
      float G = G_Schlick(NoV, NoL, k);
      vec3 F = F_Schlick(HoV, F0);
      vec3 spec = (D * G * F) / (4.0 * NoV * NoL + 1e-4);
      vec3 kD = (1.0 - F) * (1.0 - metallic);
      return (kD * albedo / PI + spec) * lCol * NoL;
    }

    void main() {
      vec3 N = normalize(vNormal);
      vec3 V = normalize(uCamPos - vWorldPos);

      float rough = 0.28;
      float enamel = 0.0;
      float ao = 1.0;
      float hCenter = 0.5;
      vec3 metalAlbedo = vec3(0.90, 0.91, 0.93); // struck architectural white platinum-silver

      if (vPart < 1.5) {
        float px = 1.35 / 1024.0;
        vec4 sC = vPart < 0.5 ? texture2D(uFrontMap, vUv) : texture2D(uBackMap, vUv);
        float hL = (vPart < 0.5 ? texture2D(uFrontMap, vUv - vec2(px, 0.0)) : texture2D(uBackMap, vUv - vec2(px, 0.0))).r;
        float hR = (vPart < 0.5 ? texture2D(uFrontMap, vUv + vec2(px, 0.0)) : texture2D(uBackMap, vUv + vec2(px, 0.0))).r;
        float hU = (vPart < 0.5 ? texture2D(uFrontMap, vUv - vec2(0.0, px)) : texture2D(uBackMap, vUv - vec2(0.0, px))).r;
        float hD = (vPart < 0.5 ? texture2D(uFrontMap, vUv + vec2(0.0, px)) : texture2D(uBackMap, vUv + vec2(0.0, px))).r;

        hCenter = sC.r;
        rough = sC.g * 0.88;
        enamel = sC.b;
        ao = sC.a;

        float bumpScale = mix(6.2, 8.8, enamel);
        float dx = (hL - hR) * bumpScale;
        float dy = (hU - hD) * bumpScale;
        vec3 T = normalize(vTangent);
        vec3 B = normalize(vBitangent);
        N = normalize(N + T * dx + B * dy);

        // Reverse face: satin brushed pale titanium-silver
        if (vPart > 0.5) {
          metalAlbedo = mix(vec3(0.76, 0.77, 0.80), vec3(0.92, 0.93, 0.96), smoothstep(0.30, 0.82, hCenter));
        } else {
          // Pure luminous white-silver relief with crisp recess shading
          metalAlbedo = mix(vec3(0.75, 0.76, 0.79), vec3(0.98, 0.985, 1.0), smoothstep(0.30, 0.82, hCenter));
        }
      } else {
        // Smooth lathe-turned white platinum rim & polished chamfers
        float lathe = sin(vUv.y * 54.0) * 0.5 + 0.5;
        float bevel = smoothstep(0.18, 0.0, vUv.y) + smoothstep(0.82, 1.0, vUv.y);
        rough = mix(0.22, 0.11, clamp(bevel, 0.0, 1.0)) + lathe * 0.03;
        ao = 0.94 + lathe * 0.06;
        metalAlbedo = mix(vec3(0.88, 0.89, 0.92), vec3(0.99, 0.995, 1.0), clamp(bevel, 0.0, 1.0));
      }

      // Pure gallery-white studio 3-point + sweeping raking light rig
      float sw = sin(uTime * 0.45) * 0.85;
      vec3 L1 = normalize(vec3(1.15 + sw, 1.35, 2.2));
      vec3 L2 = normalize(vec3(-1.85, 0.65, 1.15));
      vec3 L3 = normalize(vec3(0.25, -1.45, 1.35));

      // Evaluate struck white platinum-silver PBR
      vec3 colMetal = vec3(0.0);
      colMetal += evalLight(N, V, L1, vec3(2.65, 2.68, 2.74), metalAlbedo, 0.93, rough);
      colMetal += evalLight(N, V, L2, vec3(1.28, 1.34, 1.44), metalAlbedo, 0.93, rough * 0.92);
      colMetal += evalLight(N, V, L3, vec3(0.88, 0.90, 0.95), metalAlbedo, 0.93, rough);
      vec3 R = reflect(-V, N);
      vec3 Fenv = F_Schlick(max(dot(N, V), 0.0), metalAlbedo);
      colMetal += sampleStudioEnv(R, rough) * Fenv * 0.96;
      colMetal *= ao;

      // Evaluate Markets Eye Sovereign Crimson (#B80E19, Hue 356°) enamel inlay on Lion & Key crest
      vec3 col = colMetal;
      if (enamel > 0.02) {
        // Deep marbled Sovereign Crimson enamel internal glass depth (#2F0306 -> #B80E19)
        float vein = sin(vUv.x * 46.0 + sin(vUv.y * 38.0) * 1.65) * 0.5 + 0.5;
        float vein2 = cos(vUv.y * 54.0 - sin(vUv.x * 32.0) * 1.4) * 0.5 + 0.5;
        float marble = vein * 0.6 + vein2 * 0.4;
        float rimGlow = pow(1.0 - max(dot(N, V), 0.0), 2.4);
        vec3 rubyDeep = mix(vec3(0.068, 0.002, 0.004), vec3(0.42, 0.014, 0.020), marble * 0.65 + rimGlow * 0.35);
        // Subsurface Sovereign Crimson body + liquid glass clearcoat (F0 = 0.085, rough = 0.055)
        vec3 rubyBody = evalLight(N, V, L1, vec3(2.25, 1.92, 1.86), rubyDeep, 0.04, 0.11);
        rubyBody += evalLight(N, V, L2, vec3(1.18, 1.14, 1.22), rubyDeep, 0.04, 0.13);
        rubyBody += evalLight(N, V, L3, vec3(0.58, 0.16, 0.15), rubyDeep, 0.04, 0.18);
        // Razor-sharp curved glass clearcoat reflection
        vec3 Fcoat = F_Schlick(max(dot(N, V), 0.0), vec3(0.085));
        rubyBody += sampleStudioEnv(R, 0.045) * Fcoat * 2.55;
        // Directional Sovereign Crimson internal refraction flash (#EE2B38)
        float glint = pow(max(dot(N, normalize(L1 + V)), 0.0), 22.0);
        rubyBody += vec3(0.93, 0.14, 0.18) * glint * 0.62;
        rubyBody += vec3(0.36, 0.012, 0.018) * pow(max(dot(N, L1), 0.0), 2.2) * marble;
        col = mix(colMetal, rubyBody, smoothstep(0.15, 0.85, enamel));
      }

      // ACES filmic tone mapping + subtle gamma
      col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
      col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error('Medallion shader error:', gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  const prog = gl.createProgram();
  const vs = compile(gl.VERTEX_SHADER, VS);
  const fs = compile(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const mesh = buildCoinMesh();
  const bindBuf = (data, name, size) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
  };
  bindBuf(mesh.pos, 'aPos', 3);
  bindBuf(mesh.norm, 'aNorm', 3);
  bindBuf(mesh.uv, 'aUv', 2);
  bindBuf(mesh.part, 'aPart', 1);

  const frontTex = bakeObverseTexture();
  const backTex = bakeReverseTexture();

  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, frontTex);
  gl.uniform1i(gl.getUniformLocation(prog, 'uFrontMap'), 0);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, backTex);
  gl.uniform1i(gl.getUniformLocation(prog, 'uBackMap'), 1);

  const uProj = gl.getUniformLocation(prog, 'uProj');
  const uModel = gl.getUniformLocation(prog, 'uModel');
  const uNormalMat = gl.getUniformLocation(prog, 'uNormalMat');
  const uCamPos = gl.getUniformLocation(prog, 'uCamPos');
  const uTime = gl.getUniformLocation(prog, 'uTime');

  // Minimal 4x4 matrix math
  const perspective = (fov, asp, n, f) => {
    const t = 1 / Math.tan(fov / 2), nf = 1 / (n - f);
    return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) * nf, -1, 0, 0, 2 * f * n * nf, 0]);
  };
  const mul4 = (a, b) => {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
  };
  const rotX = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); };
  const rotY = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); };
  const rotZ = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); };
  const trans = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
  const upper3 = m => new Float32Array([m[0], m[1], m[2], m[4], m[5], m[6], m[8], m[9], m[10]]);

  // Interactive hover tilt + click-and-drag 360° inertial spin
  let dragging = false, lastX = 0, lastY = 0;
  let dragYaw = 0, dragPitch = 0, velYaw = 0, velPitch = 0;
  let hoverX = 0, hoverY = 0, curHoverX = 0, curHoverY = 0;

  canvas.style.cursor = 'grab';
  canvas.addEventListener('pointerdown', e => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  });
  canvas.addEventListener('pointermove', e => {
    const rect = canvas.getBoundingClientRect();
    hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    velYaw = dx * 0.0085;
    velPitch = dy * 0.0065;
    dragYaw += velYaw;
    dragPitch = Math.max(-0.95, Math.min(0.95, dragPitch + velPitch));
  });
  const endDrag = () => { dragging = false; canvas.style.cursor = 'grab'; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => { hoverX = 0; hoverY = 0; });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let visible = true, raf = 0, startT = performance.now();

  function resize() {
    const rect = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function render(now) {
    raf = 0;
    resize();
    const t = reduced ? 0.6 : (now - startT) * 0.001;

    if (!dragging) {
      dragYaw += velYaw;
      dragPitch = Math.max(-0.95, Math.min(0.95, dragPitch + velPitch));
      velYaw *= 0.94;
      velPitch *= 0.94;
      // Gently ease pitch back toward noble oblique hero presentation
      dragPitch *= 0.985;
    }
    curHoverX += (hoverX - curHoverX) * 0.06;
    curHoverY += (hoverY - curHoverY) * 0.06;

    // Solemn sovereign floating precession (shows obverse beauty + oblique relief glints)
    const idleYaw = reduced ? -0.26 : Math.sin(t * 0.38) * 0.42 - 0.12;
    const idlePitch = reduced ? 0.16 : Math.cos(t * 0.29) * 0.18 + 0.08;
    const idleRoll = reduced ? -0.05 : Math.sin(t * 0.23) * 0.06;
    const bobY = reduced ? 0 : Math.sin(t * 0.72) * 0.025;

    const yaw = idleYaw + dragYaw + curHoverX * 0.24;
    const pitch = idlePitch + dragPitch + curHoverY * 0.18;

    const aspect = canvas.width / Math.max(1, canvas.height);
    const proj = perspective(31 * Math.PI / 180, aspect, 0.1, 20);
    const rot = mul4(rotY(yaw), mul4(rotX(pitch), rotZ(idleRoll)));
    const model = mul4(trans(0, bobY, -4.35), rot);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);

    gl.uniformMatrix4fv(uProj, false, proj);
    gl.uniformMatrix4fv(uModel, false, model);
    gl.uniformMatrix3fv(uNormalMat, false, upper3(rot));
    gl.uniform3f(uCamPos, 0, 0, 0);
    gl.uniform1f(uTime, t);

    gl.drawArrays(gl.TRIANGLES, 0, mesh.count);

    if (visible && !reduced) raf = requestAnimationFrame(render);
  }

  const io = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(render);
  }, { rootMargin: '120px' });
  io.observe(host);

  window.addEventListener('resize', () => {
    resize();
    if (!raf) raf = requestAnimationFrame(render);
  });
  raf = requestAnimationFrame(render);
})();
