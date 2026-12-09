/* ===== A Concha do Igbin · fotos de cada galeria ("ver fotos") =====
   A chave (colecao-1, quizas...) é o "id" do quadro na exposição (js/exposicao.js).
     pasta → onde estão as fotos grandes (abrem quando a pessoa clica)
     mini  → miniaturas das mesmas fotos, com o mesmo nome (aparecem na grade; deixam a página leve)
     fotos → nomes dos arquivos. A ordem aqui não importa: o site embaralha toda vez que a galeria abre.
   Opcionais (aparecem em cima das fotos):
     video → código do vídeo no YouTube (o que vem depois de "v=" no link)
     texto → parágrafos da descrição
     ficha → ficha técnica: [ "função", "nome" ] em cada linha
     alt   → descrição das fotos da galeria (para o Google e para leitor de tela). O site junta "foto N de X".
   Para atualizar a lista de uma pasta, peça ao Claude ou rode no PowerShell:
     (Get-ChildItem <pasta> -File).Name -join '", "'                                                    */

var GALERIAS = {
  "colecao-1": {
    alt: "Fotografia de terreiro: gira de Exus e Pombagiras na kimbanda",
    pasta: "assets/exposicao/cavuca-murundu/web/",
    mini: "assets/exposicao/cavuca-murundu/mini/",
    fotos: [
      "IMG_0028.jpg", "IMG_0031.jpg", "IMG_0033.jpg", "IMG_0035.jpg", "IMG_0160.jpg", "IMG_0170.jpg",
      "IMG_0208.jpg", "IMG_0209.jpg", "IMG_0211.jpg", "IMG_0214.jpg", "IMG_0220.jpg", "IMG_0221.jpg",
      "IMG_0223.jpg", "IMG_0234.jpg", "IMG_0243.jpg", "IMG_0256.jpg", "IMG_0259.jpg", "IMG_0273.jpg",
      "IMG_0274.jpg", "IMG_0275.jpg", "IMG_0279.jpg", "IMG_0281.jpg", "IMG_0290.jpg", "IMG_0308.jpg",
      "IMG_0317.jpg", "IMG_0321.jpg", "IMG_0329.jpg", "IMG_0333.jpg", "IMG_0373.jpg", "IMG_0375.jpg",
      "IMG_0397.jpg", "IMG_0404.jpg", "IMG_0418.jpg", "IMG_0419.jpg", "IMG_0420.jpg", "IMG_0452.jpg",
      "IMG_0455.jpg", "IMG_0467.jpg", "IMG_0512.jpg", "IMG_0520.jpg", "IMG_0529.jpg", "IMG_0531.jpg",
      "IMG_0534.jpg", "IMG_0542.jpg", "IMG_0543.jpg", "IMG_0546.jpg", "IMG_0570.jpg", "IMG_0574.jpg",
      "IMG_0578.jpg", "IMG_0579.jpg", "IMG_0580.jpg", "IMG_0585.jpg", "IMG_0586.jpg", "IMG_0600.jpg",
      "IMG_0601.jpg", "IMG_0605.jpg", "IMG_0622.jpg", "IMG_0639.jpg", "IMG_0640.jpg", "IMG_0646.jpg",
      "IMG_0648.jpg", "IMG_0656.jpg", "IMG_0659.jpg", "IMG_0660.jpg", "IMG_0671.jpg", "IMG_0672.jpg",
      "IMG_0675.jpg", "IMG_0702.jpg", "IMG_0709.jpg", "IMG_0712.jpg", "IMG_0742.jpg", "IMG_0751.jpg",
      "IMG_0752.jpg", "IMG_0794.jpg", "IMG_0841.jpg", "IMG_0844.jpg", "IMG_0854.jpg", "IMG_0907.jpg",
      "IMG_0924.jpg", "IMG_0927.jpg", "IMG_0929.jpg", "IMG_0960.jpg", "IMG_0964.jpg", "IMG_0977.jpg",
      "IMG_0992.jpg", "IMG_1081.jpg", "IMG_1088.jpg", "IMG_1104.jpg", "IMG_1140.jpg", "IMG_1142.jpg",
      "IMG_1145.jpg", "IMG_1154.jpg", "IMG_1166.jpg", "IMG_1191.jpg", "IMG_1370.jpg", "IMG_1374.jpg",
      "IMG_1404.jpg", "IMG_1441.jpg", "IMG_1545.jpg", "IMG_1600.jpg", "IMG_1638.jpg", "IMG_1648.jpg",
      "IMG_1659.jpg", "IMG_1674.jpg", "IMG_1681.jpg", "IMG_1788.jpg", "IMG_2410.jpg", "IMG_2554.jpg",
      "IMG_2560.jpg", "IMG_2569.jpg", "IMG_2576.jpg", "IMG_2582.jpg", "IMG_2589.jpg", "IMG_2601.jpg",
      "IMG_2624.jpg", "IMG_2625.jpg", "IMG_2634.jpg", "IMG_2645.jpg", "IMG_2654.jpg", "IMG_2673.jpg",
      "IMG_2709.jpg", "IMG_2710.jpg", "IMG_2722.jpg", "IMG_2741.jpg", "IMG_2755.jpg", "IMG_2758.jpg",
      "IMG_2762.jpg", "IMG_2769.jpg", "IMG_2773.jpg", "IMG_2779.jpg", "IMG_2806.jpg", "IMG_2862.jpg",
      "IMG_2869.jpg", "IMG_2873.jpg", "IMG_2921.jpg", "IMG_2934.jpg", "IMG_2938.jpg", "IMG_3321.jpg",
      "IMG_3322.jpg", "IMG_3333.jpg", "IMG_3338.jpg", "IMG_3339.jpg", "IMG_3348.jpg", "IMG_3355.jpg",
      "IMG_3362.jpg", "IMG_3367.jpg", "IMG_3372.jpg", "IMG_3384.jpg", "IMG_3393.jpg", "IMG_3400.jpg",
      "IMG_3401.jpg", "IMG_3402.jpg", "IMG_3429.jpg", "IMG_3431.jpg", "IMG_3438.jpg", "IMG_3445.jpg",
      "IMG_3453.jpg", "IMG_3460.jpg", "IMG_3461.jpg", "IMG_3470.jpg", "IMG_3473.jpg", "IMG_3479.jpg",
      "IMG_3483.jpg", "IMG_3485.jpg", "IMG_3487.jpg", "IMG_3488.jpg", "IMG_3495.jpg", "IMG_3499.jpg",
      "IMG_3502.jpg", "IMG_3503.jpg", "IMG_3505.jpg", "IMG_3506.jpg", "IMG_3510.jpg", "IMG_3511.jpg",
      "IMG_3514.jpg", "IMG_3527.jpg", "IMG_3529.jpg", "IMG_3538.jpg", "IMG_3551.jpg", "IMG_3555.jpg",
      "IMG_3559.jpg", "IMG_3562.jpg", "IMG_3573.jpg", "IMG_3598.jpg", "IMG_3622.jpg", "IMG_5773.jpg",
      "IMG_5779.jpg", "IMG_8479.jpg", "IMG_8880.jpg", "IMG_8897.jpg", "IMG_8900.jpg", "IMG_8903.jpg",
      "IMG_8942.jpg", "IMG_8997.jpg", "IMG_9008.jpg", "IMG_9033.jpg", "IMG_9038.jpg", "IMG_9086.jpg",
      "IMG_9087.jpg", "IMG_9129.jpg", "IMG_9181.jpg", "IMG_9255.jpg"
    ]
  },
  // um baiano, um coco
  "colecao-2": {
    alt: "Fotografia de terreiro: gira de baianos na umbanda",
    pasta: "assets/exposicao/um-baiano-um-coco/web/",
    mini: "assets/exposicao/um-baiano-um-coco/mini/",
    fotos: [
      "IMG_6786.jpg", "IMG_6788.jpg", "IMG_6791.jpg", "IMG_6792.jpg", "IMG_6797.jpg", "IMG_6803.jpg",
      "IMG_6808.jpg", "IMG_6810.jpg", "IMG_6816.jpg", "IMG_6822.jpg", "IMG_6855.jpg", "IMG_6885.jpg",
      "IMG_6891.jpg", "IMG_6899.jpg", "IMG_6900.jpg", "IMG_6901.jpg", "IMG_6923.jpg", "IMG_6960.jpg",
      "IMG_6963.jpg", "IMG_7534.jpg", "IMG_7535.jpg", "IMG_7571.jpg", "IMG_7582.jpg", "IMG_7584.jpg",
      "IMG_7590.jpg", "IMG_7591.jpg", "IMG_7598.jpg", "IMG_7600.jpg", "IMG_7612.jpg", "IMG_7613.jpg",
      "IMG_7617.jpg", "IMG_7626.jpg", "IMG_7650.jpg", "IMG_7665.jpg", "IMG_7666.jpg", "IMG_7695.jpg",
      "IMG_7733.jpg", "IMG_7734.jpg", "VCF09303.jpg", "VCF09433.jpg", "VCF09540.jpg", "VCF09563.jpg",
      "VCF09564.jpg", "VCF09570.jpg", "VCF09573.jpg"
    ]
  },
  // quitandinha de erês
  "colecao-3": {
    alt: "Fotografia de terreiro: festa de erês no candomblé",
    pasta: "assets/exposicao/quitandinha-de-eres/web/",
    mini: "assets/exposicao/quitandinha-de-eres/mini/",
    fotos: [
      "IMG_2157.jpg", "IMG_2163.jpg", "IMG_2179.jpg", "IMG_2183.jpg", "IMG_2220.jpg", "IMG_2221.jpg",
      "IMG_2225.jpg", "IMG_2297.jpg", "IMG_2308.jpg", "IMG_2318.jpg", "IMG_2363.jpg", "IMG_2366.jpg",
      "IMG_2370.jpg", "IMG_7935.jpg", "IMG_7940.jpg", "IMG_7978.jpg", "IMG_7979.jpg", "IMG_8207.jpg",
      "IMG_8213.jpg", "IMG_8215.jpg", "IMG_8216.jpg", "IMG_8224.jpg", "IMG_8225.jpg", "IMG_8226.jpg",
      "IMG_8227.jpg", "VCF00534.jpg", "VCF00555.jpg", "VCF00591.jpg", "VCF00593.jpg", "VCF00795.jpg",
      "VCF00850.jpg", "VCF00879.jpg", "VCF00891.jpg", "VCF00943.jpg", "VCF00998.jpg", "VCF02562.jpg",
      "VCF02581.jpg", "VCF02590.jpg", "VCF02597.jpg", "VCF02604.jpg", "VCF02612.jpg", "VCF02628.jpg",
      "VCF02704.jpg", "VCF02754.jpg", "VCF02771.jpg", "VCF02792.jpg", "VCF02842.jpg", "VCF02912.jpg",
      "VCF02937.jpg", "VCF02949.jpg", "VCF02951.jpg", "VCF02959.jpg", "VCF03050.jpg", "VCF03058.jpg",
      "VCF03076.jpg", "VCF03077.jpg", "VCF03127.jpg", "VCF03140.jpg", "VCF03198.jpg", "VCF03203.jpg",
      "VCF04602.jpg", "VCF04619.jpg", "VCF04635.jpg", "VCF04648.jpg", "VCF04669.jpg", "VCF04680.jpg"
    ]
  },
  // Chapéu de couro por Zambi abençoado
  "colecao-4": {
    alt: "Fotografia de terreiro: gira de boiadeiros na umbanda",
    pasta: "assets/exposicao/chapeu-de-couro-por-zambi-abencoado/web/",
    mini: "assets/exposicao/chapeu-de-couro-por-zambi-abencoado/mini/",
    fotos: [
      "IMG_6739.jpg", "IMG_6752.jpg", "IMG_6759.jpg", "IMG_6764.jpg", "IMG_6770.jpg", "IMG_6782.jpg",
      "IMG_6958.jpg", "IMG_6978.jpg", "IMG_6979.jpg", "IMG_6984.jpg", "IMG_6985.jpg", "IMG_6986.jpg",
      "IMG_6987.jpg", "IMG_6989.jpg", "IMG_6993.jpg", "VCF08997.jpg", "VCF09000.jpg", "VCF09002.jpg"
    ]
  },
  // Conversa de malandro
  "colecao-5": {
    alt: "Fotografia de terreiro: gira de malandros no candomblé",
    pasta: "assets/exposicao/conversa-de-malandro/web/",
    mini: "assets/exposicao/conversa-de-malandro/mini/",
    fotos: [
      "IMG_0424.jpg", "IMG_0535.jpg", "IMG_0545.jpg", "IMG_0636.jpg", "IMG_0764.jpg", "IMG_0765.jpg",
      "IMG_0772.jpg", "IMG_0819.jpg", "IMG_0843.jpg", "IMG_0849.jpg", "IMG_0893.jpg", "IMG_1377.jpg",
      "IMG_1384.jpg", "IMG_1394.jpg", "IMG_1395.jpg", "IMG_1407.jpg", "IMG_1415.jpg", "IMG_1424.jpg",
      "IMG_1430.jpg", "IMG_1444.jpg", "IMG_1453.jpg", "IMG_1469.jpg", "IMG_1481.jpg", "IMG_1484.jpg",
      "IMG_1524.jpg", "IMG_1531.jpg", "IMG_1587.jpg", "IMG_1619.jpg", "IMG_1623.jpg", "IMG_1662.jpg",
      "IMG_1756.jpg", "IMG_1812.jpg", "IMG_7487.jpg", "IMG_7488.jpg", "IMG_7500.jpg", "IMG_7507.jpg",
      "IMG_7524.jpg", "IMG_7536.jpg", "IMG_7537.jpg", "IMG_7542.jpg", "IMG_7568.jpg", "IMG_7596.jpg",
      "IMG_7597.jpg", "IMG_7604.jpg", "IMG_7605.jpg", "IMG_7633.jpg", "IMG_7637.jpg", "IMG_7647.jpg",
      "IMG_7686.jpg", "IMG_7724.jpg", "IMG_7736.jpg", "IMG_7740.jpg", "IMG_7754.jpg", "IMG_7756.jpg",
      "VCF09007.jpg", "VCF09009.jpg", "VCF09010.jpg", "VCF09011.jpg", "VCF09012.jpg", "VCF09013.jpg",
      "VCF09014.jpg", "VCF09016.jpg", "VCF09017.jpg", "VCF09018.jpg", "VCF09019.jpg", "VCF09020.jpg",
      "VCF09021.jpg", "VCF09031.jpg", "VCF09167.jpg", "VCF09168.jpg", "VCF09178.jpg", "VCF09181.jpg",
      "VCF09201.jpg", "VCF09228.jpg", "VCF09313.jpg", "VCF09319.jpg", "VCF09330.jpg", "VCF09485.jpg",
      "VCF09495.jpg", "VCF09586.jpg", "VCF09644.jpg", "VCF09687.jpg"
    ]
  },
  // Xirê
  "xire": {
    alt: "Fotografia de terreiro: xirê, a roda de dança aos orixás no candomblé",
    pasta: "assets/exposicao/xire/web/",
    mini: "assets/exposicao/xire/mini/",
    fotos: [
      "IMG_5864.jpg", "IMG_5866.jpg", "IMG_5867.jpg", "IMG_5879.jpg", "IMG_5881.jpg", "IMG_5920.jpg",
      "IMG_5922.jpg", "IMG_5924.jpg", "IMG_5925.jpg", "IMG_5942.jpg", "IMG_5954.jpg", "IMG_5955.jpg",
      "IMG_5971.jpg", "IMG_5977.jpg", "IMG_5979.jpg", "IMG_5981.jpg", "IMG_5987.jpg", "IMG_5993.jpg",
      "IMG_5994.jpg", "IMG_5995.jpg", "IMG_6034.jpg", "IMG_6036.jpg", "IMG_6040.jpg", "IMG_6045.jpg",
      "IMG_6053.jpg", "IMG_6058.jpg", "IMG_6065.jpg", "IMG_6072.jpg", "IMG_6083.jpg", "IMG_6086.jpg",
      "IMG_6097.jpg", "IMG_6104.jpg", "IMG_6117.jpg", "IMG_6121.jpg", "IMG_6138.jpg", "IMG_6157.jpg",
      "IMG_6161.jpg", "IMG_6188.jpg", "IMG_6198.jpg", "IMG_6204.jpg", "IMG_6228.jpg", "IMG_6232.jpg",
      "IMG_6237.jpg", "IMG_6298.jpg", "IMG_6319.jpg", "IMG_6324.jpg", "IMG_6334.jpg", "IMG_6342.jpg",
      "IMG_6348.jpg", "IMG_6455.jpg", "IMG_6460.jpg", "IMG_7545.jpg", "IMG_7551.jpg", "IMG_7571.jpg",
      "IMG_7613.jpg", "IMG_7615.jpg", "IMG_7628.jpg", "IMG_7657.jpg", "IMG_7672.jpg", "IMG_7679.jpg",
      "IMG_7744.jpg", "IMG_7760.jpg", "IMG_7796.jpg", "IMG_7802.jpg", "IMG_7806.jpg", "IMG_7807.jpg",
      "IMG_7815.jpg", "IMG_7989.jpg", "IMG_8051.jpg", "IMG_8059.jpg", "IMG_8092.jpg", "IMG_8093.jpg",
      "IMG_8094.jpg", "IMG_8096.jpg", "IMG_8101.jpg", "IMG_8104.jpg", "IMG_8105.jpg", "IMG_8106.jpg",
      "IMG_8107.jpg", "IMG_8108.jpg", "IMG_8111.jpg", "IMG_8112.jpg", "IMG_8113.jpg", "IMG_8117.jpg",
      "IMG_8120.jpg", "IMG_8121.jpg", "IMG_8133.jpg", "IMG_8146.jpg", "IMG_8182.jpg", "IMG_8190.jpg",
      "IMG_8307.jpg", "IMG_8308.jpg", "IMG_8312.jpg", "IMG_8315.jpg", "IMG_8329.jpg", "IMG_8330.jpg",
      "IMG_8344.jpg", "IMG_8354.jpg", "IMG_8355.jpg", "IMG_8362.jpg", "IMG_8370.jpg", "IMG_8377.jpg",
      "IMG_8380.jpg", "IMG_8382.jpg", "IMG_8387.jpg", "IMG_8389.jpg", "IMG_8391.jpg", "IMG_8393.jpg",
      "IMG_8396.jpg", "IMG_8408.jpg", "IMG_8412.jpg", "IMG_8423.jpg", "IMG_8425.jpg", "IMG_8431.jpg",
      "VCF01250.jpg", "VCF01292.jpg", "VCF01309.jpg", "VCF01361.jpg", "VCF01649.jpg", "VCF01651.jpg",
      "VCF01652.jpg", "VCF01669.jpg", "VCF01748.jpg", "VCF01773.jpg", "VCF01784.jpg", "VCF01810.jpg",
      "VCF01893.jpg", "VCF01950.jpg", "VCF01963.jpg", "VCF01997.jpg", "VCF02000.jpg", "VCF02170.jpg",
      "VCF03294.jpg", "VCF03340.jpg", "VCF03391.jpg", "VCF03469.jpg", "VCF03484.jpg", "VCF03847.jpg",
      "VCF03853.jpg", "VCF03858.jpg", "VCF03927.jpg", "VCF03930.jpg", "VCF03934.jpg", "VCF03947.jpg",
      "VCF04055.jpg", "VCF04068.jpg", "VCF04236.jpg", "VCF04258.jpg", "VCF04269.jpg", "VCF04291.jpg",
      "VCF04300.jpg", "VCF04404.jpg", "VCF04408.jpg", "VCF04420.jpg", "VCF04501.jpg", "VCF04527.jpg",
      "VCF04543.jpg", "VCF04572.jpg", "VCF04582.jpg", "VCF06371.jpg", "VCF06385.jpg", "VCF06386.jpg",
      "VCF06442.jpg", "VCF06486.jpg", "VCF06493.jpg", "VCF06511.jpg", "VCF06529.jpg", "VCF06559.jpg",
      "VCF06742.jpg", "VCF07553.jpg", "VCF07593.jpg", "VCF07624.jpg", "VCF07633.jpg", "VCF07644.jpg",
      "VCF09077.jpg", "VCF09130.jpg", "VCF09154.jpg", "VCF09950.jpg"
    ]
  },

  /* ---- andanças ---- */
  // quizás, quizás, quizás (fotos de Milão, originais em assets/exposicao/quizas-quizas-quizas/)
  "quizas": {
    alt: "Fotos de viagem e turismo pela Itália",
    pasta: "assets/exposicao/quizas-quizas-quizas/web/",
    mini: "assets/exposicao/quizas-quizas-quizas/mini/",
    fotos: [
      "ECO05843.jpg", "ECO05846.jpg", "ECO05847.jpg", "ECO05848.jpg", "ECO05849.jpg", "ECO05850.jpg",
      "ECO05855.jpg", "ECO05856.jpg", "ECO05859.jpg", "ECO05861.jpg", "ECO05863.jpg", "ECO05865.jpg",
      "ECO05866.jpg", "ECO05868.jpg", "ECO05869.jpg", "ECO05876.jpg", "ECO05879.jpg", "ECO05880.jpg",
      "ECO05885.jpg", "ECO05899.jpg", "ECO05900.jpg", "ECO05902.jpg", "ECO05905.jpg", "ECO05918.jpg",
      "ECO05922.jpg", "ECO05923.jpg", "ECO05925.jpg", "ECO05927.jpg", "ECO05929.jpg", "ECO05933.jpg",
      "ECO05935.jpg", "ECO05936.jpg", "ECO05938.jpg", "ECO05942.jpg", "ECO05944.jpg", "ECO05948.jpg",
      "ECO05950.jpg", "ECO05951.jpg", "ECO05953.jpg", "ECO05954.jpg", "ECO05955.jpg", "ECO05956.jpg",
      "ECO05957.jpg", "ECO05961.jpg", "IMG_5554.jpg", "IMG_5556.jpg", "IMG_5559.jpg", "IMG_5560.jpg",
      "IMG_5562.jpg", "IMG_5564.jpg", "IMG_5571.jpg", "IMG_5573.jpg", "IMG_5574.jpg", "IMG_5588.jpg"
    ]
  },
  // é carnaval no Brasil (originais em assets/exposicao/e-carnaval-no-brasil/)
  "anhembi": {
    alt: "Fotografia do carnaval no Sambódromo do Anhembi, em São Paulo",
    pasta: "assets/exposicao/e-carnaval-no-brasil/web/",
    mini: "assets/exposicao/e-carnaval-no-brasil/mini/",
    fotos: [
      "ECO04706-2.jpg", "ECO04706.jpg", "ECO04707.jpg", "ECO04708-2.jpg", "ECO04708.jpg", "ECO04709.jpg",
      "ECO04710-2.jpg", "ECO04710.jpg", "ECO04711.jpg", "ECO04713.jpg", "ECO04714.jpg", "ECO04717.jpg",
      "ECO04718.jpg", "ECO04719-2.jpg", "ECO04719.jpg", "ECO04722.jpg", "ECO04725-2.jpg", "ECO04725.jpg",
      "ECO04726.jpg", "ECO04727.jpg", "ECO04746.jpg", "ECO04754.jpg", "ECO04757.jpg", "ECO04759.jpg",
      "ECO04761.jpg", "ECO04764.jpg", "ECO04768.jpg", "ECO04769.jpg", "ECO04772.jpg", "ECO04773.jpg",
      "ECO04774.jpg", "ECO04775.jpg", "ECO04776.jpg", "ECO04777.jpg", "ECO04778.jpg", "ECO04780.jpg",
      "ECO04784.jpg", "ECO04787.jpg", "ECO04788.jpg", "ECO04790.jpg", "ECO04800.jpg", "ECO04801.jpg",
      "ECO04802.jpg", "ECO04803.jpg", "ECO04804.jpg", "ECO04805.jpg", "ECO04806.jpg", "ECO04809.jpg",
      "ECO04810.jpg", "ECO04811.jpg"
    ]
  },
  // Confluência, videodança (originais em assets/exposicao/confluencia/)
  // só vídeo, sem fotos. Capa: um quadro do próprio vídeo, tirado do YouTube (assets/exposicao/confluencia/web/capa.jpg)
  "confluencia": {
    pasta: "assets/exposicao/confluencia/web/",
    mini: "assets/exposicao/confluencia/mini/",
    video: "MccHDPCEk6A", // https://youtu.be/MccHDPCEk6A
    texto: [
      "“Confluência” é um videodança realizado com recursos da Lei Paulo Gustavo, do Ministério da Cultura e Governo Federal, com apoio da Associação Entrelaços e da Secretaria de Cultura da Estância Turística de Salto."
    ],
    ficha: [
      ["Direção geral", "Koba"],
      ["Direção artística · Coreografia · Intérprete", "Adriano Amaral"],
      ["Captação de imagem", "Victoria Cristina & Koba"],
      ["Edição", "Victoria Cristina"],
      ["Produção geral e executiva", "Koba Prod. Cultural"],
      ["Trilha sonora", "Juan Santos"],
      ["Poemas", "Canto da Liberdade e Velho Atabaque, de Solano Trindade"]
    ],
    fotos: []
  },
  // Ela é maior que tudo: só vídeo. Capa: um quadro do próprio vídeo, tirado do YouTube (assets/exposicao/ela-e-maior-que-tudo/web/capa.jpg)
  "ela-e-maior": {
    pasta: "assets/exposicao/ela-e-maior-que-tudo/web/",
    mini: "assets/exposicao/ela-e-maior-que-tudo/mini/",
    video: "IQVEc0hEAY0", // https://youtu.be/IQVEc0hEAY0
    fotos: []
  }
};
