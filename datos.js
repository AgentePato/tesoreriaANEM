/* Datos del controlador de gastos de la ANEM.
   La web reescribe este archivo cuando pulsas «Guardar en GitHub».
   Si lo editas a mano, respeta el formato (es JSON). */
window.ANEM_DATOS = {
  "meta": {
    "title": "Controlador de gastos ANEM",
    "year": "2026",
    "fechaEjec": "13/07/2026",
    "savedAt": 1795528028240,
    "ui": {"mode": "edit", "est": true}
  },
  "events": [
    {
      "id": "e1",
      "num": "1.",
      "name": "SOBRANTE DEL AÑO 2025",
      "groups": [
        {
          "id": "g1",
          "name": "1.1 Sobrante",
          "lines": [
            {"id": "l1", "code": "1.1.1", "name": "Sobrante", "t": "i", "e": [1, 11304.99], "x": [1, 11304.99], "note": ""}
          ]
        },
        {
          "id": "g2",
          "name": "1.1.2 Sobrante comprometido",
          "lines": [
            {
              "id": "l2",
              "code": "1.1.2.1",
              "name": "Formularios reembolso",
              "t": "g",
              "e": [1, 475.92],
              "x": [1, 475.92],
              "note": "",
              "det": [
                {"d": "Marina Díaz", "e": [null, 346.34], "x": [1, 346.34]},
                {"d": "Marineta - Castro Urdiales", "e": [null, 129.58], "x": [1, 129.58]}
              ]
            }
          ]
        },
        {
          "id": "g3",
          "name": "1.2 Faltante",
          "lines": [
            {
              "id": "l3",
              "code": "1.2.1",
              "name": "XXII ENEM Murcia",
              "t": "i",
              "e": [1, 1200],
              "x": [null, null],
              "note": "",
              "det": [
                {"d": "Earnst and Young", "e": [null, 700], "x": [null, null]},
                {"d": "Axesor", "e": [null, 500], "x": [null, null]}
              ]
            },
            {
              "id": "l4",
              "code": "1.2.2.1",
              "name": "AGANEM Murcia · Inscripciones",
              "t": "i",
              "e": [2, 125],
              "x": [null, null],
              "note": "",
              "det": [
                {"d": "UMA", "e": [2, 125], "x": [null, null]}
              ]
            },
            {
              "id": "l5",
              "code": "1.2.3.1",
              "name": "XXV ENEM Madrid · Inscripciones",
              "t": "i",
              "e": [1, 100],
              "x": [1, 100],
              "note": "",
              "det": [
                {"d": "UPM", "e": [null, 100], "x": [null, 100]}
              ]
            },
            {
              "id": "l6",
              "code": "1.2.4.1",
              "name": "AGANEM Valencia · Inscripciones",
              "t": "i",
              "e": [4, 135],
              "x": [2, 135],
              "note": "",
              "det": [
                {"d": "UPM", "e": [2, 135], "x": [2, 135]},
                {"d": "UGR", "e": [2, 135], "x": [null, null]}
              ]
            },
            {
              "id": "l7",
              "code": "1.2.5.1",
              "name": "XXVI ENEM Granada · Inscripciones",
              "t": "i",
              "e": [2, 200],
              "x": [1, 200],
              "note": "",
              "det": [
                {"d": "UAB", "e": [1, 200], "x": [1, 200]},
                {"d": "UCA", "e": [1, 200], "x": [null, null]}
              ]
            },
            {"id": "l8", "code": "1.2.5.1", "name": "XXVI ENEM Granada · Inscripciones UGR", "t": "i", "e": [2, 240], "x": [2, 240], "note": ""},
            {"id": "l9", "code": "1.2.5.1", "name": "XXVI ENEM Granada · Devolución UGR", "t": "g", "e": [1, 120], "x": [1, 120], "note": "David UGR"},
            {
              "id": "l10",
              "code": "1.2.5.2",
              "name": "XXVI ENEM Granada · Empresas",
              "t": "i",
              "e": [1, 2000],
              "x": [1, 250],
              "note": "",
              "det": [
                {"d": "IEB", "e": [1, 1500], "x": [null, null]},
                {"d": "NTT Data", "e": [1, 250], "x": [1, 250]},
                {"d": "PwC", "e": [1, 250], "x": [null, null]}
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "e2",
      "num": "2.",
      "name": "CUOTAS DE MEMBRESÍA",
      "groups": [
        {
          "id": "g4",
          "name": "2.1 Membresías",
          "lines": [
            {"id": "l11", "code": "2.1.1", "name": "Cuotas", "t": "i", "e": [350, 9], "x": [320, 9], "note": ""},
            {"id": "l12", "code": "2.1.2", "name": "Comisiones por cobro", "t": "g", "e": [350, 0.57], "x": [320, 0.57], "note": "Stripe"}
          ]
        },
        {
          "id": "g5",
          "name": "2.3 Pasarela Stripe",
          "lines": [
            {"id": "l13", "code": "2.3.1", "name": "Comisiones movimientos", "t": "g", "e": [1, 10], "x": [1, 12.75], "note": "Suma de comisiones individuales por movimiento (ver Excel)"},
            {"id": "l14", "code": "2.3.1", "name": "Comisiones movimientos (abono)", "t": "i", "e": [null, null], "x": [1, 3.28], "note": ""}
          ]
        },
        {
          "id": "g6",
          "name": "2.4 Cuotas ANEM-RSME",
          "lines": [
            {"id": "l15", "code": "2.4.1", "name": "Cuotas", "t": "i", "e": [35, 6], "x": [29, 6], "note": ""}
          ]
        },
        {
          "id": "g7",
          "name": "2.4 Cuotas ANEM-AMAT",
          "lines": [
            {"id": "l16", "code": "2.4.1", "name": "Cuotas", "t": "i", "e": [15, 7], "x": [10, 12], "note": ""},
            {"id": "l17", "code": "2.4.2", "name": "Comisiones por cobro", "t": "g", "e": [15, 0.67], "x": [10, 0.67], "note": ""}
          ]
        }
      ]
    },
    {
      "id": "e3",
      "num": "3.",
      "name": "ASAMBLEA GENERAL ORDINARIA OVIEDO",
      "groups": [
        {
          "id": "g8",
          "name": "3.1 Inscripciones",
          "lines": [
            {"id": "l18", "code": "3.1.1", "name": "Inscripciones básicas", "t": "i", "e": [52, 115], "x": [40, 115], "note": "2UAL, 3UAM, 1UPM, 2UPNA, 3US, 3URJC, 2UA, 3UCLM, 3CUNEF, 1Nebrija, 2UAB, 2UV, 3UMA, 3UR, 1ULL, 3UPV, 2UJI, 1ULL"},
            {"id": "l19", "code": "3.1.2", "name": "Inscripción extras", "t": "i", "e": [5, 144], "x": [2, 144], "note": "1 US, 1 UPV"},
            {"id": "l20", "code": "3.1.3", "name": "Inscripciones parciales", "t": "i", "e": [6, 115], "x": [null, null], "note": ""},
            {"id": "l21", "code": "3.1.4", "name": "Inscripción sin alojamiento", "t": "i", "e": [1, 70], "x": [1, 70], "note": "1 UV"},
            {"id": "l22", "code": "3.1.5", "name": "Inscripción miembros", "t": "i", "e": [null, null], "x": [null, null], "note": ""}
          ]
        },
        {
          "id": "g9",
          "name": "3.2 Gastos y ayudas",
          "lines": [
            {
              "id": "l23",
              "code": "3.2.1",
              "name": "Alojamiento",
              "t": "g",
              "e": [68, 78.97059],
              "x": [1, 5040],
              "note": "Fianza · Reserva NAP · 1er pago 50%",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 600]},
                {"d": "", "e": [null, null], "x": [1, 2085]},
                {"d": "", "e": [null, null], "x": [1, 2355]}
              ]
            },
            {
              "id": "l24",
              "code": "3.2.2",
              "name": "Manutención",
              "t": "g",
              "e": [73, 60.27397],
              "x": [1, 4130],
              "note": "Reserva sidrería · Cenas El Manglar · Sidrería",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 100]},
                {"d": "", "e": [null, null], "x": [1, 690]},
                {"d": "", "e": [null, null], "x": [1, 1900]},
                {"d": "", "e": [null, null], "x": [1, 1440]}
              ]
            },
            {
              "id": "l25",
              "code": "3.2.3",
              "name": "Logística y espacios",
              "t": "g",
              "e": [1, 435],
              "x": [1, 818.74],
              "note": "Papelería Vincelle · Seguro Mapfre · Reembolso Pelayo · Reserva espacio Calatrava",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 256.75]},
                {"d": "", "e": [null, null], "x": [1, 216.3]},
                {"d": "", "e": [null, null], "x": [1, 234.37]},
                {"d": "", "e": [null, null], "x": [1, 111.32]}
              ]
            },
            {
              "id": "l26",
              "code": "3.2.4",
              "name": "Transporte JD",
              "t": "g",
              "e": [1, 111],
              "x": [1, 93.27],
              "note": "",
              "det": [
                {"d": "Comida Andrea", "e": [null, null], "x": [1, 16.47]},
                {"d": "Transporte Pepe", "e": [null, null], "x": [1, 76.8]}
              ],
              "jd": true
            },
            {
              "id": "l27",
              "code": "3.2.5",
              "name": "Ayudas y subvenciones",
              "t": "i",
              "e": [1, 1000],
              "x": [1, 1800],
              "note": "Subvención ministerio",
              "det": [
                {"d": "Universidad", "e": [null, null], "x": [1, 800]},
                {"d": "Ministerio", "e": [null, null], "x": [1, 1000]}
              ]
            },
            {
              "id": "l28",
              "code": "3.2.6",
              "name": "Otros",
              "t": "i",
              "e": [1, 2600],
              "x": [1, 1000],
              "note": "Fundación Oviedo",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 500]},
                {"d": "", "e": [null, null], "x": [1, 500]}
              ]
            },
            {
              "id": "l29",
              "code": "3.2.6",
              "name": "Otros",
              "t": "g",
              "e": [1, 500],
              "x": [1, 157.7],
              "note": "Cable Pelayo · Envío de cafeteras · Reembolso Jesús · Reembolso David",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 19.99]},
                {"d": "", "e": [null, null], "x": [1, 24.74]},
                {"d": "", "e": [null, null], "x": [1, 31.04]},
                {"d": "", "e": [null, null], "x": [1, 81.93]}
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "e4",
      "num": "4.",
      "name": "FINAL FOUR LIGA MADRID",
      "groups": [
        {
          "id": "g10",
          "name": "4.1 Inscripciones",
          "lines": [
            {"id": "l30", "code": "4.1.1", "name": "Inscripciones básicas", "t": "i", "e": [null, null], "x": [null, null], "note": ""},
            {"id": "l31", "code": "4.1.2", "name": "Inscripción extras", "t": "i", "e": [3, 210], "x": [null, null], "note": ""},
            {"id": "l32", "code": "4.1.3", "name": "Inscripciones parciales", "t": "i", "e": [7, 50], "x": [null, null], "note": ""}
          ]
        },
        {
          "id": "g11",
          "name": "4.2 Gastos y ayudas",
          "lines": [
            {"id": "l33", "code": "4.2.1", "name": "Alojamiento", "t": "i", "e": [1, 4950], "x": [null, null], "note": ""},
            {"id": "l34", "code": "4.2.1", "name": "Alojamiento", "t": "g", "e": [30, 195], "x": [null, null], "note": ""},
            {"id": "l35", "code": "4.2.1", "name": "Alojamiento JD", "t": "g", "e": [null, null], "x": [1, 383.89], "note": "Javi, Adri (en el Excel está en la misma fila que el alojamiento)", "jd": true},
            {"id": "l36", "code": "4.2.1", "name": "Alojamiento (2)", "t": "g", "e": [5, 210], "x": [null, null], "note": ""},
            {
              "id": "l37",
              "code": "4.2.2",
              "name": "Manutención",
              "t": "g",
              "e": [50, 8],
              "x": [1, 751.97],
              "note": "Pago 1 menús · Pago 2 menús · Coffee breaks Troya",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 195.5]},
                {"d": "", "e": [null, null], "x": [1, 272]},
                {"d": "", "e": [null, null], "x": [1, 284.47]}
              ]
            },
            {
              "id": "l38",
              "code": "4.2.3",
              "name": "Logística y espacios",
              "t": "g",
              "e": [1, 100],
              "x": [1, 207.75],
              "note": "Papelería deck box · Cartas Rodrigo",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 48]},
                {"d": "", "e": [null, null], "x": [1, 159.75]}
              ]
            },
            {
              "id": "l39",
              "code": "4.2.4",
              "name": "Transporte JD",
              "t": "g",
              "e": [1, 100],
              "x": [1, 157.3],
              "note": "",
              "det": [
                {"d": "Transporte Javi", "e": [null, null], "x": [1, 109.9]},
                {"d": "Transporte Adri", "e": [null, null], "x": [1, 47.4]}
              ],
              "jd": true
            },
            {"id": "l40", "code": "4.2.4", "name": "Ayudas y subvenciones", "t": "i", "e": [1, 1000], "x": [1, 1000], "note": "Subvención ministerio"},
            {"id": "l41", "code": "4.2.5", "name": "Otros", "t": "i", "e": [2, 400], "x": [null, null], "note": ""},
            {"id": "l42", "code": "4.2.5", "name": "Otros", "t": "g", "e": [null, null], "x": [1, 23.93], "note": "Uber Rodrigo"}
          ]
        }
      ]
    },
    {
      "id": "e5",
      "num": "5.",
      "name": "XXVII ENEM SANTIAGO",
      "groups": [
        {
          "id": "g12",
          "name": "5.1 Inscripciones",
          "lines": [
            {"id": "l43", "code": "5.1.1", "name": "Inscripciones tipo 1 (completa)", "t": "i", "e": [215, 200], "x": [174, 200], "note": "Ejec.: 169 + 5 · 2 cambios de sin alojamiento a completa de último momento (+80 €)"},
            {
              "id": "l44",
              "code": "5.1.1",
              "name": "Devoluciones inscripciones tipo 1",
              "t": "g",
              "e": [null, null],
              "x": [1, 920],
              "note": "Devolución J. Peinado (Alana), Mario Jaén, Ismael Jiménez, Aarón CO",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 200]},
                {"d": "", "e": [null, null], "x": [1, 200]},
                {"d": "", "e": [null, null], "x": [1, 200]},
                {"d": "", "e": [null, null], "x": [1, 320]}
              ]
            },
            {"id": "l45", "code": "5.1.2", "name": "Inscripciones tipo 2 (sin alojamiento)", "t": "i", "e": [25, 120], "x": [40, 120], "note": ""},
            {"id": "l46", "code": "5.1.3", "name": "Inscripciones tipo 3 (sin alojamiento ni manuten.)", "t": "i", "e": [10, 90], "x": [11, 60], "note": ""},
            {"id": "l47", "code": "5.1.4", "name": "Inscripciones tipo 4 (solo AGANEM)", "t": "i", "e": [10, 60], "x": [null, null], "note": ""},
            {"id": "l48", "code": "5.1.5", "name": "Inscripciones tipo 5 (online)", "t": "i", "e": [null, null], "x": [null, null], "note": ""},
            {"id": "l49", "code": "5.1.6", "name": "Inscripciones tipo 6 (foro)", "t": "i", "e": [null, null], "x": [null, null], "note": ""}
          ]
        },
        {
          "id": "g13",
          "name": "5.2 Mecenazgos y subvenciones",
          "lines": [
            {
              "id": "l50",
              "code": "5.2.1",
              "name": "Mecenazgos de entidades públicas y/o científicas",
              "t": "i",
              "e": [1, 7900],
              "x": [1, 8850],
              "note": "",
              "det": [
                {"d": "FESPM", "e": [null, null], "x": [1, 600]},
                {"d": "CDM", "e": [null, null], "x": [1, 2000]},
                {"d": "INE", "e": [null, null], "x": [1, 250]},
                {"d": "Xunta", "e": [null, null], "x": [1, 6000]}
              ]
            },
            {
              "id": "l51",
              "code": "5.2.2",
              "name": "Mecenazgos de entidades privadas",
              "t": "i",
              "e": [1, 4950],
              "x": [1, 5200],
              "note": "",
              "det": [
                {"d": "IIC", "e": [null, null], "x": [1, 950]},
                {"d": "Redeia", "e": [null, null], "x": [1, 2500]},
                {"d": "GMS", "e": [null, null], "x": [1, 250]},
                {"d": "Casio", "e": [null, null], "x": [1, 1500]}
              ]
            },
            {"id": "l52", "code": "5.2.3", "name": "Ayudas de Universidad", "t": "i", "e": [1, 2400], "x": [null, null], "note": ""}
          ]
        },
        {
          "id": "g14",
          "name": "5.3 Gastos",
          "lines": [
            {"id": "l53", "code": "5.3.1", "name": "Alojamiento", "t": "g", "e": [1, 20075], "x": [null, null], "note": ""},
            {
              "id": "l54",
              "code": "5.3.2",
              "name": "Manutención",
              "t": "g",
              "e": [1, 35140],
              "x": [1, 5614.72],
              "note": "Fianza 10% · Cóctel Óscar Rivas · Catering Beach Solpor",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 319]},
                {"d": "", "e": [null, null], "x": [1, 3349.5]},
                {"d": "", "e": [null, null], "x": [1, 714.94]},
                {"d": "", "e": [null, null], "x": [1, 1231.28]}
              ]
            },
            {
              "id": "l55",
              "code": "5.3.3",
              "name": "Logística",
              "t": "g",
              "e": [1, 1750],
              "x": [1, 179.36],
              "note": "",
              "det": [
                {"d": "Ilunion seguridad apertura", "e": [null, null], "x": [1, 179.36]}
              ]
            },
            {
              "id": "l56",
              "code": "5.3.4",
              "name": "Ponentes",
              "t": "g",
              "e": [1, 1444],
              "x": [1, 1002.63],
              "note": "Marta Macho · Jesús Gacías · MatesMike · Los que pagó Aarón · Adolfo Quirós · Carlos Vinuesa · Jesús Gacías taxi",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 39]},
                {"d": "", "e": [null, null], "x": [1, 8]},
                {"d": "", "e": [null, null], "x": [1, 125.1]},
                {"d": "", "e": [null, null], "x": [1, 163.83]},
                {"d": "", "e": [null, null], "x": [1, 57.7]},
                {"d": "", "e": [null, null], "x": [1, 324]},
                {"d": "", "e": [null, null], "x": [1, 112]},
                {"d": "", "e": [null, null], "x": [1, 150]},
                {"d": "", "e": [null, null], "x": [1, 23]}
              ]
            },
            {
              "id": "l57",
              "code": "5.3.5",
              "name": "Transporte JD",
              "t": "g",
              "e": [1, 350],
              "x": [1, 61.7],
              "note": "Transporte ida y vuelta Andrea · Comida primer día Santi y Andrea",
              "det": [
                {"d": "Transporte Andrea (ida)", "e": [null, null], "x": [1, 14.45]},
                {"d": "Transporte Andrea (vuelta)", "e": [null, null], "x": [1, 19.25]},
                {"d": "Comida primer día Santi y Andrea", "e": [null, null], "x": [1, 28]}
              ],
              "jd": true
            },
            {
              "id": "l58",
              "code": "5.3.6",
              "name": "Otros",
              "t": "g",
              "e": [1, 4115],
              "x": [1, 923.33],
              "note": "",
              "det": [
                {"d": "Lanyards", "e": [null, null], "x": [1, 330.33]},
                {"d": "Fábrica de nikis", "e": [null, null], "x": [1, 315]},
                {"d": "Conservas Dardo", "e": [null, null], "x": [1, 278]}
              ]
            }
          ]
        },
        {
          "id": "g15",
          "name": "5.4 Noches extras",
          "lines": [
            {"id": "l59", "code": "5.4.1", "name": "Noche extra", "t": "i", "e": [null, null], "x": [1, 2007.15], "note": "66 + 44 + 22×8 + 16,5×21 + 66×8 + 33×21 + 44×2 + 49,5 + 16,15"}
          ]
        }
      ]
    },
    {
      "id": "e6",
      "num": "6.",
      "name": "REPRESENTACIÓN DE LA ANEM",
      "groups": [
        {
          "id": "g16",
          "name": "6.1 CREUP",
          "lines": [
            {"id": "l60", "code": "6.1.1", "name": "Stage Formativo", "t": "g", "e": [1, 155], "x": [null, null], "note": "", "jd": true},
            {"id": "l61", "code": "6.1.2", "name": "Asamblea General Ordinaria", "t": "g", "e": [2, 200], "x": [null, null], "note": "", "jd": true},
            {"id": "l62", "code": "6.1.3", "name": "Transporte CREUP", "t": "g", "e": [1, 300], "x": [null, null], "note": "", "jd": true}
          ]
        },
        {
          "id": "g17",
          "name": "6.2 Entidades matemáticas y ferias",
          "lines": [
            {
              "id": "l63",
              "code": "6.2.1",
              "name": "CEMat",
              "t": "g",
              "e": [1, 100],
              "x": [1, 65.9],
              "note": "",
              "det": [
                {"d": "Transporte Javi", "e": [null, null], "x": [1, 65.9]}
              ],
              "jd": true
            },
            {"id": "l64", "code": "6.2.2", "name": "CDM", "t": "i", "e": [null, null], "x": [1, 30.75], "note": "", "jd": true},
            {
              "id": "l65",
              "code": "6.2.2",
              "name": "CDM",
              "t": "g",
              "e": [1, 200],
              "x": [1, 243.15],
              "note": "",
              "det": [
                {"d": "Alojamiento y transporte Javi", "e": [null, null], "x": [1, 212.4]},
                {"d": "Transporte Marina", "e": [null, null], "x": [1, 30.75]}
              ],
              "jd": true
            },
            {"id": "l66", "code": "6.2.3", "name": "RSME", "t": "g", "e": [1, 75], "x": [null, null], "note": "", "jd": true},
            {
              "id": "l67",
              "code": "6.2.4",
              "name": "FESPM",
              "t": "g",
              "e": [1, 1050],
              "x": [1, 415],
              "note": "",
              "det": [
                {"d": "Inscripción Marina, Raquel y Andrea (3 × 120)", "e": [null, null], "x": [1, 360]},
                {"d": "Extra Andrea", "e": [null, null], "x": [1, 55]}
              ],
              "jd": true
            },
            {"id": "l68", "code": "6.2.6", "name": "Feria MadridesCiencia", "t": "i", "e": [1, 600], "x": [1, 540], "note": "", "jd": true},
            {
              "id": "l69",
              "code": "6.2.6",
              "name": "Feria MadridesCiencia",
              "t": "g",
              "e": [1, 600],
              "x": [1, 482.11],
              "note": "",
              "det": [
                {"d": "Billetes de tren y gasolina (Jorge, Marina, María G, Pepe, Adrián Montoya, Alice, Adrián Toledo, Andrea)", "e": [null, null], "x": [1, 358.9]},
                {"d": "Copistería", "e": [null, null], "x": [1, 18.5]},
                {"d": "Chino", "e": [null, null], "x": [1, 104.71]}
              ],
              "jd": true
            },
            {"id": "l70", "code": "6.2.7", "name": "Otras ferias y congresos", "t": "g", "e": [1, 200], "x": [null, null], "note": "", "jd": true}
          ]
        }
      ]
    },
    {
      "id": "e7",
      "num": "7.",
      "name": "ACTIVIDADES",
      "groups": [
        {
          "id": "g18",
          "name": "7.1 Día Pi 2026",
          "lines": [
            {"id": "l71", "code": "7.1.1", "name": "Premios", "t": "g", "e": [1, 200], "x": [null, null], "note": ""}
          ]
        },
        {
          "id": "g19",
          "name": "7.2 Otras actividades",
          "lines": [
            {
              "id": "l72",
              "code": "7.2.1",
              "name": "Torneo ajedrez",
              "t": "g",
              "e": [1, 100],
              "x": [1, 100.04],
              "note": "",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 60]},
                {"d": "", "e": [null, null], "x": [1, 10.4]},
                {"d": "", "e": [null, null], "x": [1, 29.64]}
              ]
            },
            {"id": "l73", "code": "7.2.3", "name": "Otras actividades", "t": "g", "e": [1, 200], "x": [1, 93.85], "note": "Marcapáginas"}
          ]
        },
        {
          "id": "g20",
          "name": "7.3 Liga Matemática",
          "lines": [
            {"id": "l74", "code": "7.3.1", "name": "Premios", "t": "g", "e": [1, 100], "x": [null, null], "note": ""},
            {"id": "l75", "code": "7.3.2", "name": "Transporte y logística", "t": "g", "e": [1, 100], "x": [null, null], "note": ""}
          ]
        }
      ]
    },
    {
      "id": "e8",
      "num": "8.",
      "name": "MANTENIMIENTO DE RECURSOS ELECTRÓNICOS",
      "groups": [
        {
          "id": "g21",
          "name": "8.1 Hosting web - Hosting Genius",
          "lines": [
            {"id": "l76", "code": "8.1.1", "name": "Hosting", "t": "g", "e": [4, 48.16], "x": [3, 48.16], "note": ""},
            {"id": "l77", "code": "8.1.2", "name": "Mantenimiento", "t": "g", "e": [2, 18.15], "x": [2, 18.15], "note": ""}
          ]
        }
      ]
    },
    {
      "id": "e9",
      "num": "9.",
      "name": "COMISIONES BANCARIAS",
      "groups": [
        {
          "id": "g22",
          "name": "9.1 Comisión de mantenimiento",
          "lines": [
            {"id": "l78", "code": "9.1.1", "name": "Comisión trimestral de mantenimiento", "t": "g", "e": [1, 24], "x": [1, 24], "note": ""},
            {"id": "l79", "code": "9.1.2", "name": "Comisión traspaso y cancelación", "t": "g", "e": [1, 20], "x": [1, 0.68], "note": ""}
          ]
        }
      ]
    },
    {
      "id": "e10",
      "num": "10.",
      "name": "FONDO DE MANIOBRA",
      "groups": [
        {
          "id": "g23",
          "name": "10.1 Gastos no previstos",
          "lines": [
            {
              "id": "l80",
              "code": "10.1.1",
              "name": "Gastos no previstos",
              "t": "g",
              "e": [1, 850],
              "x": [1, 445.85],
              "note": "Comisiones que nos tienen que devolver de Santander",
              "det": [
                {"d": "", "e": [null, null], "x": [1, 250.55]},
                {"d": "", "e": [null, null], "x": [1, 195.3]}
              ]
            }
          ]
        },
        {
          "id": "g24",
          "name": "10.2 Ingresos no previstos",
          "lines": [
            {"id": "l81", "code": "10.2.1", "name": "Ingresos no previstos", "t": "i", "e": [1, 850], "x": [null, null], "note": ""}
          ]
        }
      ]
    }
  ],
  "recibir": [
    {"id": "p1", "c": "Devolución de comisiones", "w": "Banco Santander", "ev": "e10", "v": 445.85, "f": "", "s": "Pendiente", "n": "Comentario del Excel en 10.1.1"},
    {"id": "p2", "c": "XXII ENEM Murcia (faltante)", "w": "Ernest and Young / Axesor", "ev": "e1", "v": 1200, "f": "", "s": "Por confirmar", "n": "Presupuestado y sin cobrar a 13/07"},
    {"id": "p3", "c": "AGANEM Murcia · inscripciones", "w": "2 UMA", "ev": "e1", "v": 250, "f": "", "s": "Por confirmar", "n": "Presupuestado y sin cobrar a 13/07"},
    {"id": "p4", "c": "AGANEM Valencia · inscripciones", "w": "2 UGR", "ev": "e1", "v": 270, "f": "", "s": "Por confirmar", "n": "Est. 4 × 135 €, cobradas 2"},
    {"id": "p5", "c": "XXVI ENEM Granada · inscripciones", "w": "1 UCA", "ev": "e1", "v": 200, "f": "", "s": "Por confirmar", "n": "Est. 2 × 200 €, cobrada 1"},
    {"id": "p6", "c": "XXVI ENEM Granada · empresas", "w": "IEB / PwC", "ev": "e1", "v": 1750, "f": "", "s": "Por confirmar", "n": "Est. 2.000 €, cobrados 250 € (NTT Data)"},
    {"id": "p7", "c": "XXVII ENEM · Ayudas de Universidad", "w": "Universidad", "ev": "e5", "v": 2400, "f": "", "s": "Por confirmar", "n": "Presupuestado y sin cobrar a 13/07"}
  ],
  "hacer": [
    {"id": "p8", "c": "XXVII ENEM · Alojamiento", "w": "Proveedor alojamiento", "ev": "e5", "v": 20075, "f": "", "s": "Por confirmar", "n": "Presupuestado y sin ejecutar a 13/07"},
    {"id": "p9", "c": "XXVII ENEM · Manutención (resto)", "w": "Proveedores catering", "ev": "e5", "v": 29525.28, "f": "", "s": "Por confirmar", "n": "Est. 35.140 € − ejecutado 5.614,72 €"},
    {"id": "p10", "c": "CREUP · Stage Formativo", "w": "CREUP", "ev": "e6", "v": 155, "f": "", "s": "Por confirmar", "n": "Presupuestado y sin ejecutar"},
    {"id": "p11", "c": "CREUP · Asamblea General Ordinaria", "w": "CREUP", "ev": "e6", "v": 400, "f": "", "s": "Por confirmar", "n": "Presupuestado y sin ejecutar"},
    {"id": "p12", "c": "CREUP · Transporte", "w": "JD", "ev": "e6", "v": 300, "f": "", "s": "Por confirmar", "n": "Presupuestado y sin ejecutar"},
    {"id": "p13", "c": "Hosting Genius · cuota pendiente", "w": "Hosting Genius", "ev": "e8", "v": 48.16, "f": "", "s": "Por confirmar", "n": "Est. 4 cuotas, pagadas 3"}
  ]
};
