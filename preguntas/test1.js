/* =====================================================================
   TEST 1 — TAI-L 2025 (Modelo A)
   Transcripción literal del examen (se respetan los errores del original).

   CÓMO CORREGIR UNA PREGUNTA
   - Busca su id (T1-045) o su referencia en el PDF (PP-45, S1-4, S2-7, PP-R1...).
   - Cada pregunta es una llamada q( id, ref, bloque, tema, enunciado, opciones, correcta ).
   - correcta es la LETRA de la plantilla oficial: "a", "b", "c" o "d". "ANULADA" si fue anulada.
   - bloque: "I", "II", "III", "IV" o "INDEFINIDO". tema: número dentro del bloque
     (ver temas.js) o null si no está claro. Para buscar pendientes: Ctrl+F "INDEFINIDO".
   - ref: PP = Primera parte, S1 = Supuesto I, S2 = Supuesto II, R = pregunta de reserva.
   ===================================================================== */
(function () {
  const q = (id, ref, bloque, tema, enunciado, opciones, correcta, nota) => ({
    id, ref, bloque, tema, enunciado, opciones, correcta, nota: nota || null,
    reserva: /-R\d+$/.test(ref),
    anulada: correcta === "ANULADA",
    parte: ref.startsWith("S1") ? "S1" : ref.startsWith("S2") ? "S2" : "PP"
  });

  const T = {
    id: "test1",
    nombre: "Test 1 · TAI-L 2025 (Modelo A)",
    contextos: {
      S1: {
        titulo: "SUPUESTO I",
        antes: [
          `El Ministerio de Educación, Formación Profesional y Deportes ha puesto en marcha el proyecto EDUCA-DATA 2030, cuyo objetivo es diseñar, desarrollar e implantar un sistema integral para el seguimiento, análisis y toma de decisiones estratégicas sobre los diferentes programas educativos.`,
          `El sistema permitirá la visualización de indicadores clave de rendimiento (KPI) relativos a centros educativos, programas formativos y alumnado, entre otros muchos. La solución se integrará con los sistemas corporativos existentes mediante servicios REST y procesamientos ETL, y almacenará la información en una base de datos Oracle Database 19c Enterprise Edition.`,
          `El desarrollo se realizará utilizando Java SE Development Kit (JDK) 17, Spring Boot 3.2.2, Apache Maven 3.9.6, un servidor de aplicaciones Apache Tomcat 10.1.18 y un frontend basado en HTML5, CSS3 y JavaScript ECMAScript 2022. El control de versiones se realizará con Git 2.43 y la integración continua mediante Jenkins 2.426.`,
          `Asimismo, el sistema incorporará funcionalidades de inteligencia artificial basadas en modelos de predicción implementados con Python 3.11 y TensorFlow 2.15 para anticipar riesgos de abandono escolar.`,
          `Además, la aplicación se integrará con una aplicación desarrollada en C# 14 y .NET 10 para obtener otros indicadores relevantes para el sistema.`,
          `Una propuesta de parte del modelo de datos de EDUCA-DATA 2030 es el siguiente:`
        ],
        imagen: "img/supuesto1-modelo.png",
        imagenAlt: "Modelo de datos: CENTRO_EDUCATIVO (PK id_centro, codigo_centro, provincia, fecha_alta); PROGRAMA_FORMATIVO (PK id_programa, FK id_centro, fecha_inicio, fecha_fin); ALUMNO (PK id_alumno, dni, fecha_nacimiento, nombre, email); MATRICULA (PK id_matricula, FK id_alumno, FK id_programa, estado); INDICADOR (PK id_indicador, FK id_programa, FK id_centro, FK id_alumno, valor, fecha_calculo). Relaciones: CENTRO_EDUCATIVO (1,1)-(0,N) PROGRAMA_FORMATIVO; ALUMNO (1,1)-(1,N) MATRICULA; PROGRAMA_FORMATIVO (1,1)-(0,N) MATRICULA; PROGRAMA_FORMATIVO (0,1)-(0,N) INDICADOR; CENTRO_EDUCATIVO (0,1)-(0,N) INDICADOR; ALUMNO (0,1)-(0,N) INDICADOR.",
        despues: [
          `Usted forma parte del equipo técnico responsable del diseño, desarrollo, implantación y soporte de este proyecto y deberá responder a las cuestiones que se le plantean a continuación.`,
          `Para responder a estas, suponga que tiene todos los permisos necesarios en las diferentes tecnologías empleadas y que, salvo que se especifique lo contrario, se utilizan las librerías nativas que ya han sido declaradas de cada lenguaje de programación utilizado.`
        ]
      },
      S2: {
        titulo: "SUPUESTO II",
        antes: [
          `La Subdirección General de Tecnologías de la Información y Comunicaciones (en adelante SGTIC) del Ministerio al que usted se acaba de incorporar, mantiene un CPD principal que cuenta con la siguiente infraestructura física y lógica:`,
          `- Servidores Windows Server 2019 para los servicios de Directorio Activo (AD), DNS y DHCP.\n- Servidores Linux Red Hat Enterprise Linux (RHEL) 8.8, basado en Systemd, para los servicios web, base de datos y correo electrónico.`,
          `A nivel de comunicaciones la SGTIC cuenta con switches y routers Cisco IOS 15.x y firewalls de distintos fabricantes para realizar la segmentación de red.`,
          `Se dispone de dos líneas redundadas para la conexión a Internet y otras dos líneas para la conexión a Red SARA.`,
          `Los puestos de trabajo son Windows 11 Enterprise en versión 25H2.`,
          `La SGTIC cuenta con dos grandes rangos de direccionamiento:`,
          `- La red interna 10.30.16.0/20, que da servicio a usuarios y servidores internos.\n- La DMZ 172.19.50.0/27, que aloja, entre otros servicios, los servidores web01 (Nginx) y mail01 (Postfix).`,
          `Entre otras, la SGTIC cuenta con una VLAN denominada VLAN 10 para usuarios y otra denominada VLAN 20 para servidores.`,
          `El router de distribución integra DHCP relay hacia el servidor DHCP de la VLAN 20.`,
          `Entre sus tareas como integrante del Servicio de Sistemas, Comunicaciones y Seguridad Informática de la SGTIC se encuentran el mantenimiento y operación de los distintos elementos que conforman la infraestructura tecnológica de la SGTIC, así como el diagnóstico y resolución de las incidencias que afecten a dichos elementos.`,
          `Salvo indicación expresa, usted dispone de los permisos necesarios para realizar todas las operaciones requeridas y las siguientes preguntas están referidas a la infraestructura anteriormente especificada.`
        ],
        imagen: null,
        despues: []
      }
    },
    preguntas: [

// ============================ PRIMERA PARTE ============================

q("T1-001","PP-1","I",1,
`En la Constitución Española de 1978, en relación con la sucesión al trono se prefiere siempre:`,
[`En la misma línea, el grado más lejano al más próximo.`,`En el mismo grado, la línea anterior a las posteriores.`,`En la misma línea, el grado más próximo al más remoto.`,`En el mismo grado, la línea posterior a las anteriores.`],"c"),

q("T1-002","PP-2","I",1,
`Indique cuál de los siguientes principios se garantiza en el artículo 9 de la Constitución Española de 1978:`,
[`La retroactividad de disposiciones sancionadoras no favorables o restrictivas de derechos individuales.`,`La retroactividad de disposiciones sancionadoras favorables.`,`La interdicción de la arbitrariedad de los poderes públicos.`,`La irretroactividad de disposiciones sancionadoras favorables o restrictivas de derechos colectivos.`],"c"),

q("T1-003","PP-3","I",2,
`¿Cuál de las siguientes afirmaciones sobre la Diputación Permanente es correcta, según el artículo 78 de la Constitución Española de 1978?`,
[`Cada Cámara contará con una Diputación Permanente de al menos quince miembros, elegidos por sufragio directo de entre los parlamentarios de cada grupo.`,`La Diputación Permanente del Congreso será presidida por el Presidente del Senado, y la del Senado por el Presidente del Congreso.`,`En cada Cámara habrá una Diputación Permanente compuesta de un mínimo de veintiún miembros, que representarán a los grupos parlamentarios en proporción a su importancia numérica.`,`La Diputación Permanente solo puede ejercer sus funciones durante los períodos entre sesiones ordinarias, quedando suspendidas en caso de disolución de las Cámaras.`],"c"),

q("T1-004","PP-4","I",2,
`¿Cuáles son las funciones que el artículo 66 de la Constitución Española de 1978 atribuye directamente a las Cortes Generales?`,
[`Ejercer la potestad legislativa del Estado, aprobar los Presupuestos y controlar la acción del Gobierno.`,`Elegir al Presidente del Gobierno, aprobar los Presupuestos y ratificar los tratados internacionales.`,`Dictar decretos-leyes, aprobar los Presupuestos y controlar la acción del Gobierno.`,`Ejercer la potestad legislativa del Estado, nombrar al Defensor del Pueblo y elegir a los magistrados del Tribunal Supremo.`],"a"),

q("T1-005","PP-5","I",3,
`Conforme al artículo 21 de la Ley 50/1997, de 27 de noviembre, del Gobierno, ¿cuál de las siguientes opciones es una función del Gobierno en funciones?`,
[`Aprobar el Proyecto de Ley de Presupuestos Generales del Estado.`,`Presentar Proyectos de Ley al Congreso de los Diputados.`,`Proponer al Rey la disolución del Congreso de los Diputados.`,`Limitar su gestión al despacho ordinario de los asuntos públicos.`],"d"),

q("T1-006","PP-6","I",3,
`Según establece el artículo 99 de la Constitución Española de 1978 que regula el proceso de investidura del Presidente del Gobierno, ¿qué mayoría se exige en la primera votación?`,
[`Mayoría simple del Congreso de los Diputados.`,`Mayoría absoluta del Congreso de los Diputados.`,`Mayoría absoluta del Senado.`,`Mayoría de dos tercios del Congreso de los Diputados.`],"b"),

q("T1-007","PP-7","I",4,
`Dentro del marco de la Agenda 2030, señale cuál de los siguientes es el Objetivo de Desarrollo Sostenible número 1:`,
[`Lucha contra el hambre.`,`Consumo responsable.`,`Paz y justicia.`,`Erradicación de la pobreza.`],"d"),

q("T1-008","PP-8","I",4,
`Según establece el artículo 78 del Real Decreto Legislativo 5/2015, de 30 de octubre, por el que se aprueba el texto refundido de la Ley del Estatuto Básico del Empleado Público, señale cuál de los siguientes NO es uno de los principios de provisión de puestos de trabajo del personal funcionario de carrera:`,
[`Mérito.`,`Conocimiento.`,`Igualdad.`,`Publicidad.`],"b"),

q("T1-009","PP-9","I",4,
`Según establece la Ley 19/2013, de 9 de diciembre, de transparencia, acceso a la información pública y buen gobierno, señale cuál de los siguientes es miembro de la Comisión de Transparencia y Buen Gobierno:`,
[`Un representante del Defensor del Pueblo.`,`Un representante de la Subsecretaría de Estado del Ministerio de Hacienda.`,`Un representante del Tribunal Constitucional.`,`Un representante de la Agencia Estatal de Administración Tributaria.`],"a"),

q("T1-010","PP-10","I",5,
`De conformidad con el artículo 4 de la Ley Orgánica 1/2004, de 28 de diciembre, de Medidas de Protección Integral contra la Violencia de Género, indique cuál de las siguientes opciones es correcta en relación con los principios y valores del sistema educativo:`,
[`La Educación Infantil contribuirá a desarrollar en el alumnado su capacidad para adquirir habilidades en la resolución pacífica de conflictos y para comprender y respetar la igualdad entre sexos.`,`La Educación Primaria contribuirá a desarrollar en el alumnado la capacidad para relacionarse con los demás de forma pacífica y para conocer, valorar y respetar la igualdad de oportunidades de hombres y mujeres.`,`La Educación Secundaria Obligatoria contribuirá a desarrollar en el alumnado la capacidad para consolidar su madurez personal, social y moral, que les permita actuar de forma responsable y autónoma y para analizar y valorar críticamente las desigualdades de sexo y fomentar la igualdad real y efectiva entre hombres y mujeres.`,`Las Universidades incluirán y fomentarán en todos los ámbitos académicos la formación, docencia e investigación en igualdad de género y no discriminación de forma transversal.`],"d"),

q("T1-011","PP-11","I",5,
`De conformidad con el artículo 4.2 del Real Decreto Legislativo 1/2013, de 29 de noviembre, por el que se aprueba el Texto Refundido de la Ley General de derechos de las personas con discapacidad y de su inclusión social, a los efectos de esta ley, ¿cuál es el grado minimo reconocido a partir del cual se tiene la consideración de persona con discapacidad?`,
[`30 por ciento.`,`33 por ciento.`,`35 por ciento.`,`38 por ciento.`],"b"),

q("T1-012","PP-12","I",6,
`¿Qué información está almacenada en la zona de seguridad del DNI electrónico, accesible en lectura por el ciudadano en los Puntos de Actualización del DNIe?`,
[`El certificado de Firma (No Repudio).`,`El certificado de Autenticación (Digital Signature).`,`El certificado CA intermedia emisora.`,`La imagen de la fotografía.`],"d"),

q("T1-013","PP-13","I",6,
`De conformidad con el Anexo III del Reglamento 910/2014 del Parlamento Europeo y del Consejo de 23 de julio de 2014 relativo a la identificación electrónica y los servicios de confianza para las transacciones electrónicas en el mercado interior y por la que se deroga la Directiva 1999/93/CE, los certificados cualificados de sello electrónico contendrán:`,
[`El nombre o los nombres de dominio explotados por la persona física o jurídica a la que se expida el certificado.`,`Al menos, el nombre del creador del sello y, cuando proceda, el número de registro, tal como se recojan en los registros oficiales.`,`Los elementos de la dirección, incluyendo al menos la ciudad y el Estado de la persona física o jurídica a quien se expida el certificado, y, cuando proceda, según figure en los registros oficiales.`,`Para personas físicas: al menos el nombre de la persona a la que se expida el certificado, o un seudónimo; si se usara un seudónimo, se indicará claramente.`],"b"),

q("T1-014","PP-14","I",6,
`En relación con el uso de pseudónimos en los certificados cualificados, la Ley 6/2020, de 11 de noviembre, reguladora de determinados aspectos de los servicios electrónicos de confianza, establece que:`,
[`Está prohibido el uso de pseudónimos para garantizar la transparencia y la gestión del proceso administrativo.`,`El prestador debe revelar la identidad real del titular únicamente si este lo autoriza expresamente.`,`El prestador está obligado a revelar la identidad real a solicitud de los órganos judiciales y otras autoridades públicas en el ejercicio de sus funciones.`,`Solo los certificados de sello electrónico de persona jurídica admiten pseudónimo.`],"c"),

q("T1-015","PP-15","I",7,
`De conformidad con el artículo 96 de la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales, ¿a qué hace referencia el derecho al testamento digital?`,
[`A la transmisión automática de activos financieros digitales de personas fallecidas.`,`Al acceso a contenidos gestionados por prestadores de servicios de la sociedad de la información sobre personas fallecidas.`,`A la herencia de dispositivos digitales físicos del fallecido.`,`A la supresión automática y obligatoria de los datos personales del fallecido.`],"b"),

q("T1-016","PP-16","I",7,
`Según el artículo 79 de la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales, indique cuándo son aplicables los derechos y libertades consagrados en la Constitución y en los Tratados y Convenios Internacionales:`,
[`Solo son aplicables fuera de Internet.`,`Son aplicables en Internet únicamente cuando exista tratamiento de datos personales.`,`Son plenamente aplicables en Internet, con la colaboración de los prestadores de servicios de la sociedad de la información.`,`Se aplican en Internet solo si así lo establece un desarrollo reglamentario posterior.`],"c"),

q("T1-017","PP-17","I",8,
`¿Cuál de las siguientes opciones NO está considerada una norma técnica de interoperabilidad a desarrollar, de obligado cumplimiento por parte de las Administraciones Públicas, según el Real Decreto 4/2010, de 8 de enero, por el que se regula el Esquema Nacional de Interoperabilidad en el ámbito de la Administración Electrónica?`,
[`Norma Técnica de Interoperabilidad de Reutilización de Activos en modo producto y en modo servicio.`,`Norma Técnica de Interoperabilidad de Plan de Seguridad para gestión de ciberataques.`,`Norma Técnica de Interoperabilidad de Plan de Direccionamiento.`,`Norma Técnica de Interoperabilidad de Sistema de Referencia de documentos y repositorios de confianza.`],"b"),

q("T1-018","PP-18","I",8,
`Con base en el Real Decreto 311/2022, de 3 de mayo, por el que se regula el Esquema Nacional de Seguridad, indique qué se define como un incidente de seguridad en el que, debido a una violación de las medidas técnicas u organizativas de seguridad, una información o un servicio quedan expuestos, o potencialmente expuestos, a un acceso no autorizado.`,
[`Ciberincidente.`,`Ciberataque.`,`Compromiso de la seguridad.`,`Categoría de seguridad de un sistema.`],"c"),

q("T1-019","PP-19","I",8,
`De conformidad con el artículo 13 del Real Decreto 311/2022, de 3 de mayo, por el que se regula el Esquema Nacional de Seguridad, ¿a quién le corresponde, por sí mismo o a través de recursos propios o contratados, encargarse de desarrollar la forma concreta de implementar la seguridad en el sistema y la supervisión de la operación diaria del mismo?`,
[`Al responsable del sistema.`,`Al responsable del servicio del sistema.`,`Al responsable de la Inspección Técnica de Seguridad.`,`Al responsable de la seguridad.`],"a"),

q("T1-020","PP-20","I",8,
`De conformidad con el artículo 18 del Real Decreto 209/2003, de 21 de febrero, por el que se regulan los registros y las notificaciones telemáticas, así como la utilización de medios telemáticos para la sustitución de la aportación de certificados por los ciudadanos, indique la sentencia INCORRECTA:`,
[`En los registros telemáticos serán considerados días inhábiles los así declarados para todo el territorio nacional en el calendario anual de días inhábiles.`,`La entrada de las solicitudes, escritos y comunicaciones recibidas en un día inhábil para el registro telemático se entenderá efectuada en la primera hora del primer día hábil siguiente.`,`Los registros telemáticos realizarán y anotarán entradas y salidas de escritos y comunicaciones en días inhábiles, aunque no compute a efectos de los plazos.`,`En lo que respecta a registros telemáticos referentes a trámites cuya instrucción y resolución corresponda a órganos cuya competencia esté territorialmente delimitada a una comunidad autónoma, provincia o municipio, serán días inhábiles los así declarados en el ámbito territorial correspondiente.`],"ANULADA"),

q("T1-021","PP-21","I",9,
`¿Cuál de los siguientes NO es uno de los servicios de la Plataforma de Intermediación de Datos?`,
[`Consulta de datos de identidad.`,`Consulta de situación actual de prestaciones por desempleo.`,`Consulta de datos de patrimonio.`,`Consulta de títulos no universitarios por documentación.`],"c"),

q("T1-022","PP-22","I",8,
`Según el artículo 2 del Real Decreto 203/2021, de 30 de marzo, por el que se aprueba el Reglamento de actuación y funcionamiento del sector público por medios electrónicos, el principio de personalización y proactividad se entiende como la capacidad de las Administraciones Públicas para:`,
[`Proporcionar servicios precumplimentados y anticiparse a las posibles necesidades del usuario final, partiendo del conocimiento adquirido de este último.`,`Personalizar la imagen y el diseño de la sede electrónica según las preferencias de cada interesado.`,`Compartir datos y posibilitar el intercambio personalizado de información.`,`Verificar la identidad del usuario mediante múltiples factores de autenticación personalizados en función del riesgo del trámite.`],"a"),

q("T1-023","PP-23","II",1,
`¿Qué nivel de caché está integrado físicamente dentro del núcleo del procesador, es el más rápido y tiene la menor capacidad de almacenamiento?`,
[`Caché L1.`,`Caché L2.`,`Caché L3.`,`Caché L4.`],"a"),

q("T1-024","PP-24","II",1,
`En relación con los componentes de un ordenador, ¿cuál es la función principal del bus del sistema?`,
[`Ejecutar las instrucciones del sistema almacenadas en memoria.`,`Suministrar energía eléctrica del sistema a todos los componentes del ordenador.`,`Almacenar de forma permanente el sistema operativo y los datos del usuario.`,`Transferir datos, direcciones y señales de control entre la CPU, la memoria y los periféricos.`],"d"),

q("T1-025","PP-25","II",2,
`¿Cuál de las siguientes características describe correctamente una unidad de estado sólido (SSD)?`,
[`Almacena datos en discos magnéticos giratorios de alta densidad.`,`Utiliza memoria RAM volátil para el almacenamiento persistente de datos.`,`Es un dispositivo para almacenar datos en memoria no volátil sin partes móviles.`,`Requiere cabezales de lectura mecánicos para acceder a los datos almacenados.`],"c"),

q("T1-026","PP-26","II",2,
`¿Cuál es el ancho de banda máximo de la especificación HDMI 2.1?`,
[`10 Gbps.`,`18 Gbps.`,`32 Gbps.`,`48 Gbps.`],"d"),

// INDEFINIDO: podría ser II-2 (almacenamiento) o IV-2 (almacenamiento y virtualización)
q("T1-027","PP-27","INDEFINIDO",null,
`¿Cuántos fallos de dispositivo puede tolerar un conjunto RAID 5 sin pérdida de datos?`,
[`Ningún fallo de dispositivo.`,`Un fallo de dispositivo.`,`Dos fallos de dispositivo.`,`Tres fallos de dispositivo.`],"b"),

q("T1-028","PP-28","II",2,
`¿Qué es el Internet Printing Protocol (IPP)?`,
[`Una colección de estándares abiertos que define un protocolo de impresión en red de alto nivel.`,`Un protocolo de compresión de datos orientado a la transmisión de documentos a impresoras.`,`Un formato de archivo para documentos imprimibles de tipo vectorial.`,`Un estándar de conexión física para impresoras mediante cable USB.`],"a"),

q("T1-029","PP-29","II",3,
`En el formato de ficheros CSV, descrito en RFC 4180, ¿qué regla es correcta?`,
[`Las comillas dobles están prohibidas, solo se permiten comillas simples.`,`Cada registro va en una línea separada por CRLF; y los campos que contengan caracteres coma, comillas o saltos de línea deben ir con comillas dobles.`,`Los campos nunca pueden contener comas, aunque estén delimitados por comillas dobles.`,`El tipo MIME registrado para CSV es “application/csv”.`],"b"),

q("T1-030","PP-30","II",3,
`Según la definición estándar de JSON, RFC 8259, un valor JSON debe pertenecer a uno de estos tipos o literales. ¿Cuál es el conjunto correcto?`,
[`object, array, number, string, date y undefined.`,`object, array, number, string, boolean y function.`,`object, array, number, string, true, false y null.`,`object, array, number, string, boolean y NaN.`],"c"),

q("T1-031","PP-31","II",4,
`¿Cuál es el kernel sobre el que se basa Android?`,
[`Mach Kernel.`,`Windows NT Kernel.`,`Kernel de Linux.`,`Microkernel L4.`],"c"),

q("T1-032","PP-32","II",4,
`En el contexto de iOS, ¿cómo se denomina la técnica que garantiza que las aplicaciones solo accedan a sus propios recursos y datos, mejorando la seguridad del sistema?`,
[`Sandboxing.`,`Jailbreaking.`,`Sideloading.`,`Hypervisioning.`],"a"),

q("T1-033","PP-33","II",5,
`¿Cuál de las siguientes bases de datos utiliza Cypher como lenguaje de consulta de información?`,
[`MongoDB.`,`CouchDB.`,`Cassandra.`,`Neo4j.`],"d"),

q("T1-034","PP-34","II",5,
`En el contexto de las bases de datos orientadas a objetos, ¿cuál de los siguientes NO es considerado un constructor de tipo de colección?`,
[`Columna.`,`Array.`,`Bolsa.`,`Lista.`],"a"),

q("T1-035","PP-35","II",5,
`En el contexto de las bases de datos orientadas a objetos, y en relación con el identificador de objeto único (OID), ¿cuál de las siguientes opciones es correcta?`,
[`Es visible para el usuario externo.`,`Puede depender de atributos del objeto.`,`Está generado por el sistema.`,`Está almacenado en el programa de aplicación que declara el objeto.`],"c"),

q("T1-036","PP-36","II",5,
`Indique cuál de las siguientes opciones se corresponde con tipos de bases de datos NoSQL:`,
[`Sistemáticos y documentales.`,`Clave-valor y sistemáticos.`,`Documentales y clave-valor.`,`Grafos y metodológicas.`],"c"),

// INDEFINIDO: podría ser II-6 (OLAP / inteligencia de negocio) o III-1 (modelado de datos)
q("T1-037","PP-37","INDEFINIDO",null,
`En el modelo de datos dimensional de Kimball, una dimensión outrigger es:`,
[`Una tabla de hechos enlazada en otra tabla de hechos.`,`Una tabla de dimensión enlazada en otra tabla de dimensión.`,`Una tabla de dimensión enlazada en una tabla de hechos.`,`Una tabla de hechos enlazada en una tabla de dimensión.`],"b"),

// INDEFINIDO: podría ser II-5 (modelo relacional) o III-1 (modelado de datos)
q("T1-038","PP-38","INDEFINIDO",null,
`En una entidad de base de datos con 4 columnas y 7 filas:`,
[`El grado es 4 y la cardinalidad 7.`,`La cardinalidad es 4 y el grado 7.`,`El grado es 4 y el dominio 7.`,`El dominio es 4 y la cardinalidad 7.`],"a"),

q("T1-039","PP-39","III",1,
`Un atributo representado con una elipse discontinua en un diagrama entidad-relación significa que es un atributo:`,
[`Clave primaria.`,`Compuesto.`,`Multivaluado.`,`Derivado.`],"d"),

q("T1-040","PP-40","III",2,
`En JavaScript, siendo a = 10, b = 4 y c = 4, la expresión condicional (a + b) % 2 == 0 ? c + 4 : c - 2 da como resultado:`,
[`8`,`4`,`7`,`9`],"a"),

q("T1-041","PP-41","II",3,
`Señale la opción correcta en relación a los árboles rojo-negro:`,
[`Un nodo negro puede tener más de 2 subárboles.`,`Si un nodo es rojo, sus hijos son nodos rojos.`,`Para cada nodo, el camino de ese nodo a las hojas descendientes contiene la misma cantidad de nodos rojos.`,`La raíz es un nodo negro.`],"d"),

q("T1-042","PP-42","III",3,
`¿A qué tipo de comandos SQL pertenece la instrucción DENY en Transact-SQL?`,
[`DCL.`,`DQL.`,`DML.`,`TCL.`],"a"),

q("T1-043","PP-43","III",3,
`En SQL, si se quiere restituir todas las modificaciones de datos realizadas desde el inicio de una transacción, o desde un punto de retorno, se debe usar la sentencia:`,
[`SAVEPOINT`,`DELETE`,`ROLLBACK`,`RETURNBACK`],"c"),

q("T1-044","PP-44","III",3,
`En una base de datos relacional existe una tabla "Departamento". Si lo que se quiere validar es un cambio antes del evento, indique cuál sería una forma válida de comenzar la creación de un Trigger en el estándar ANSI SQL:`,
[`CREATE TRIGGER Validar_cambio BEFORE UPDATE OF TABLE Departamento`,`CREATE NEW TRIGGER Validar_cambio OF Departamento BEFORE UPDATE`,`CREATE TRIGGER Validar_cambio ON TABLE Departamento BEFORE UPDATE`,`CREATE TRIGGER Validar_cambio BEFORE UPDATE ON Departamento`],"d"),

q("T1-045","PP-45","III",4,
`¿Qué patrón de diseño de comportamiento se utiliza para notificar automáticamente a múltiples objetos sobre los cambios de estado de un sujeto, manteniendo un acoplamiento débil?`,
[`Singleton.`,`Observer.`,`Adapter.`,`Factory Method.`],"b"),

q("T1-046","PP-46","III",4,
`En una arquitectura de herencia simple, si una subclase define un método con la misma lista de parámetros que un método de su superclase para especializar su comportamiento, ¿qué concepto se está aplicando?`,
[`Sobrecarga (Overloading).`,`Ocultación de atributos (Field Hiding).`,`Sobrescritura (Overriding).`,`Agregación (Aggregating).`],"c"),

q("T1-047","PP-47","III",5,
`¿Cuál es el componente encargado de compilar el código intermedio a código máquina en tiempo de ejecución en la arquitectura Java EE/Jakarta EE?`,
[`El Garbage Collector.`,`El bytecode.`,`El JIT (Just-In-Time Compiler).`,`El SDK (Software Development Kit).`],"c"),

q("T1-048","PP-48","III",5,
`Dentro de la plataforma .NET, ¿cómo se denomina el componente encargado de ejecutar el manejo de excepciones y la recolección de basura?`,
[`MSBuild.`,`Kestrel.`,`CLR (Common Language Runtime).`,`NuGet.`],"c"),

q("T1-049","PP-49","III",5,
`Los ensamblados son, entre otras cosas, las unidades fundamentales de implementación para aplicaciones basadas en la plataforma .NET. Señale cuál es una de sus características:`,
[`Se implementan como archivos que tienen ".jpx" o ".dtl" como extensión.`,`En el caso de las bibliotecas que tienen como destino .NET Framework, pueden compartir ensamblados entre aplicaciones si los coloca en la caché global de aplicaciones (GAP).`,`Proporcionan a Internet Information Services la información necesaria para conocer las versiones de los archivos.`,`Solo se cargan en memoria si son necesarios. Si no se usan, no se cargan.`],"d"),

q("T1-050","PP-50","III",6,
`¿Cuál es la finalidad de WSDL 2.0, según la especificación del W3C?`,
[`Ser un lenguaje XML para describir servicios web, permitiendo describir el servicio a partir de un modelo abstracto de lo que ofrece.`,`Ser un protocolo de mensajería que define un “envelope” y reglas de codificación para invocaciones remotas.`,`Ser un protocolo de aplicación que define métodos (GET, POST, PUT, DELETE) y códigos de estado para operar sobre recursos.`,`Ser un protocolo de comunicación bidireccional con “handshake” y “framing” sobre TCP para tiempo real.`],"a"),

q("T1-051","PP-51","IV",8,
`Según la categorización habitual de métodos HTTP, ¿cuál de los siguientes métodos es idempotente pero NO seguro?`,
[`GET`,`POST`,`PUT`,`CONNECT`],"c"),

q("T1-052","PP-52","III",7,
`Según el HTML Living Standard de WHATWG, ¿en qué posición debe aparecer la declaración DOCTYPE dentro de la estructura de un documento HTML?`,
[`En la primera línea, antes del elemento raíz <html>.`,`Dentro del elemento <head>, como primera instrucción antes de cualquier metadato.`,`Dentro del elemento raíz <html>, como primera instrucción.`,`Al inicio del elemento <body>, antes de cualquier contenido visible.`],"a"),

q("T1-053","PP-53","III",7,
`Según la especificación XML del W3C, ¿cuántos elementos raíz puede contener un documento XML bien formado?`,
[`Ninguno, si el documento declara un DTD externo que lo define.`,`Varios, siempre que estén separados por instrucciones de procesamiento.`,`Solo dos: uno para el prólogo y otro para el contenido del documento.`,`Solo uno: el elemento raíz, cuyas etiquetas de apertura y cierre no se encuentran dentro del contenido de ningún otro elemento.`],"d"),

q("T1-054","PP-54","III",8,
`De acuerdo con el artículo 3 del Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, indique la opción correcta acerca del contenido accesible de sitios web y apps móviles:`,
[`Incluye la información textual y no textual, documentos y formularios descargables y contenidos multimedia pregrabados, así como el diseño de los dispositivos de interacción como pantallas, teclados y ratones.`,`Incluye la información textual y no textual, documentos y formularios descargables, contenidos multimedia pregrabados, interacción bidireccional y la cumplimentación de procesos de identificación, autenticación, firma y pago.`,`Los documentos y formularios descargables no están incluidos, por la posibilidad de tratarse de contenidos de terceros que no están bajo el control del sujeto obligado.`,`La cumplimentación de procesos de identificación, autenticación, firma y pago no están incluidos, por gestionarse generalmente a través de sistemas de terceros.`],"b"),

q("T1-055","PP-55","IV",null,
`De acuerdo con el CCN-CERT, ¿cuál de los siguientes NO se considera un mecanismo de Autenticación Multi-Factor (MFA)?`,
[`Contraseña + Token OTP (One Time Password).`,`Escáner de Iris + Huella dactilar.`,`Contraseña + Escáner de Iris.`,`Tarjeta de identificación + Reconocimiento facial.`],"b"),

q("T1-056","PP-56","III",9,
`¿Cuál de los siguientes NO es un producto orientado a las pruebas de software?`,
[`Avocado.`,`Cucumber.`,`TestLink.`,`OneTrust.`],"d"),

q("T1-057","PP-57","III",9,
`En el contexto de una plataforma de desarrollo colaborativo, ¿qué describe mejor una “pull request”?`,
[`Un comando de Git que obtiene cambios remotos y los integra en la rama local actual.`,`Una propuesta para fusionar un conjunto de cambios de una rama en otra.`,`Un mecanismo de Git para crear una etiqueta que marque un punto concreto del historial.`,`Un mecanismo para que un desarrollador solicite retirar (“pull”) la versión de código actualmente en producción y volver a la versión anterior estable.`],"b"),

q("T1-058","PP-58","III",9,
`Señala la respuesta correcta acerca de las pruebas de software:`,
[`Las pruebas de regresión comprueban que los cambios sobre un componente de un sistema de información no introducen un comportamiento no deseado o errores adicionales en otros componentes no modificados.`,`Las pruebas de tipo “caja blanca” consideran exclusivamente las entradas y salidas del sistema sin preocuparse por la estructura interna del mismo.`,`Las pruebas unitarias sirven para que el usuario del sistema determine su aceptación final, desde el punto de vista de su funcionalidad y rendimiento.`,`Las pruebas circunstanciales examinan las interfaces entre grupos de componentes o subsistemas para asegurar que son llamados en las circunstancias adecuadas y que los datos o mensajes que se transmiten son los requeridos.`],"a"),

q("T1-059","PP-59","II",4,
`¿Qué formato de disco se puede usar de manera nativa tanto en sistemas operativos Windows, en volúmenes de más de 32 GB, como en macOS Tahoe?`,
[`ExFAT`,`APFS`,`HFS+`,`ReFS`],"a"),

q("T1-060","PP-60","IV",1,
`En Linux, para ver en tiempo real el contenido de un fichero de registro a medida que crece, se puede usar el comando:`,
[`tail -r`,`tail -f`,`tail -w`,`tail -u`],"b"),

q("T1-061","PP-61","IV",1,
`Una tarea en el Crontab de Linux con la especificación de tiempo 0 5 8 11 * se ejecutará:`,
[`A las 00:05 del día 11 de agosto.`,`A las 05:00 del día 8 de noviembre.`,`A las 05:00 del día 11 de agosto.`,`A las 00:05 del día 8 de noviembre.`],"b"),

q("T1-062","PP-62","IV",2,
`En el ámbito de la virtualización de sistemas, un hipervisor de tipo 1 se caracteriza por:`,
[`Ejecutarse como una aplicación sobre un sistema operativo anfitrión.`,`Ejecutarse directamente sobre el hardware físico sin necesidad de un sistema operativo anfitrión.`,`Requerir almacenamiento compartido para funcionar correctamente.`,`Limitar la ejecución a una única máquina virtual por host.`],"b"),

q("T1-063","PP-63","IV",2,
`En sistemas de almacenamiento virtualizado, ¿cuál de las siguientes es una diferencia entre un snapshot y una copia de seguridad?`,
[`El snapshot garantiza la conservación permanente de los datos de un sistema, mientras que la copia de seguridad es temporal.`,`El snapshot sustituye completamente a la copia de seguridad cuando existe redundancia en el almacenamiento.`,`El snapshot replica los datos en un sistema independiente, mientras que la copia de seguridad se mantiene en el mismo sistema.`,`Un snapshot es una captura del estado completo de un sistema o conjunto de datos en un momento específico, mientras que un backup consiste en crear una réplica exacta de los datos originales con el propósito de restaurarlos en caso de pérdida, daño o error.`],"d"),

q("T1-064","PP-64","IV",3,
`¿Qué comando de Docker permite crear e iniciar un nuevo contenedor, descargando la imagen si es necesario, y ejecutar en el contenedor un comando especificado?`,
[`docker run`,`docker start`,`docker exec`,`docker play`],"a"),

q("T1-065","PP-65","IV",3,
`De los componentes de Kubernetes que forman el plano de control y que toman decisiones globales sobre el clúster, ¿cuál es responsable de decidir en qué nodo debe ejecutarse un Pod basándose en los recursos disponibles?`,
[`kube-apiserver`,`etcd`,`kube-scheduler`,`kube-controller-manager`],"c"),

q("T1-066","PP-66","IV",4,
`Al administrar la seguridad de usuarios en Windows Server, ¿qué objeto de Directorio Activo (AD) permite aplicar políticas de contraseña diferentes a usuarios o grupos específicos dentro de un mismo dominio?`,
[`Password Settings Object (PSO).`,`Group Policy Container (GPC).`,`Fine-Grained Schema Object (FGSO).`,`Account Lockout Controller (ALC).`],"a"),

q("T1-067","PP-67","IV",null,
`Dentro de la administración de seguridad en switches, ¿en qué consiste una dirección MAC de tipo "sticky"?`,
[`Es una dirección aprendida dinámicamente que se convierte en parte de la configuración en ejecución y puede guardarse de forma permanente.`,`Es una dirección que se borra automáticamente de la tabla de direcciones tras un reinicio del dispositivo.`,`Es una dirección a través de la cual, si se recibe una BPDU cualquiera, el puerto se apaga automáticamente.`,`Es una dirección que permite al puerto del switch entrar en modo "forwarding" ignorando el protocolo Spanning Tree.`],"a"),

q("T1-068","PP-68","IV",null,
`¿Cuál de las siguientes es una base de datos de vulnerabilidades?`,
[`NVD.`,`UTM.`,`CVDB.`,`SCAP.`],"a"),

q("T1-069","PP-69","IV",null,
`De acuerdo con las recomendaciones del CCN-CERT, un requisito para una contraseña robusta es:`,
[`Tener al menos 7 caracteres.`,`Incluir datos del usuario, como su nombre o fecha de nacimiento.`,`Usar frases cortas sin sentido.`,`Apuntar la contraseña en un papel guardado en un bolso o cartera personal.`],"c"),

q("T1-070","PP-70","IV",5,
`Según el estándar ANSI/TIA 942-B, la zona de un Centro de Procesamiento de Datos donde se ubican elementos finales, como un servidor o un mainframe, se denomina:`,
[`MDA (Main Distribution Area).`,`EDA (Equipment Distribution Area).`,`HDA (Horizontal Distribution Area).`,`IDA (Intermediate Distribution Area).`],"b"),

q("T1-071","PP-71","IV",7,
`Dentro del modelo de referencia OSI, ¿qué capa tiene como función principal la negociación de la sintaxis de transferencia y la aplicación de transformaciones de datos tales como el cifrado y la compresión?`,
[`Capa de sesión.`,`Capa de presentación.`,`Capa de aplicación.`,`Capa de transporte.`],"b"),

q("T1-072","PP-72","IV",6,
`En el contexto de las redes de comunicaciones, ¿cuál es una característica definitoria de la conmutación de circuitos frente a la conmutación de paquetes?`,
[`El aprovechamiento del ancho de banda es más eficiente al ser compartido por múltiples usuarios.`,`Cada unidad de información o paquete puede seguir una ruta distinta hacia el destino.`,`Se establece un camino físico o lógico dedicado y exclusivo entre los nodos durante la comunicación.`,`Los datos se almacenan en los nodos intermedios antes de ser reenviados.`],"c"),

q("T1-073","PP-73","IV",7,
`Dada la red 10.0.0.0/8, se necesitan crear 600 subredes. ¿Cuál es la máscara de subred mínima que satisface este requisito?`,
[`/17`,`/18`,`/16`,`/19`],"b"),

q("T1-074","PP-74","IV",7,
`Según establece la RFC 8200, ¿cuál es el propósito del campo "Hop Limit" en la cabecera fija de IPv6?`,
[`Determinar la prioridad de la calidad de servicio (QoS) del paquete.`,`Indicar el número máximo de saltos que un paquete puede dar antes de ser descartado.`,`Especificar el tamaño total de la carga útil del paquete.`,`Identificar el tipo de cabecera de extensión que sigue a la cabecera fija.`],"b"),

q("T1-075","PP-75","IV",8,
`¿Cuál es una de las principales ventajas técnicas de TLS 1.3 respecto a TLS 1.2?`,
[`Aumenta el número de pasos de verificación en el handshake para asegurar que la clave sea más larga.`,`Elimina el uso de certificados digitales, basándose únicamente en contraseñas de un solo uso (OTP).`,`Obliga a que el cliente y el servidor se encuentren en la misma subred física.`,`Permite completar el handshake en un solo viaje de ida y vuelta (1-RTT), reduciendo la latencia.`],"d"),

q("T1-076","PP-76","IV",8,
`En una interacción cliente-servidor mediante HTTP, ¿qué clase de códigos de estado indican que se ha producido un error por parte del cliente?`,
[`Códigos 2xx`,`Códigos 3xx`,`Códigos 4xx`,`Códigos 5xx`],"c"),

q("T1-077","PP-77","IV",9,
`Dentro de las amenazas dirigidas al puesto del usuario, ¿en qué consiste la técnica de "Pharming" para la obtención ilícita de credenciales?`,
[`En la alteración del proceso de resolución de nombres (fichero hosts o caché DNS) para redirigir al usuario a una página web falsa, incluso si este escribe la dirección correcta en el navegador.`,`En el envío masivo de correos electrónicos suplantando la identidad de una entidad financiera para que el usuario pinche en un enlace malicioso.`,`En la instalación de un programa malicioso que registra todas las pulsaciones de teclas realizadas en un dispositivo infectado.`,`En el uso de técnicas de ingeniería social telefónica con las que se suplanta la identidad de una empresa, organización o persona de confianza, con el fin de obtener información personal y sensible.`],"a"),

q("T1-078","PP-78","IV",9,
`En el diseño de una arquitectura de red segura, ¿qué configuración perimetral permite aislar los servidores que ofrecen servicios al exterior, impidiendo que una intrusión en estos comprometa directamente la red interna?`,
[`La implementación de una red privada virtual (VPN) de acceso remoto para todos los usuarios externos.`,`La creación de una zona desmilitarizada (DMZ) mediante el uso de cortafuegos que segmenten el tráfico.`,`El uso de un único sistema de detección de intrusiones (IDS) configurado en modo promiscuo en el núcleo de la red.`,`La asignación de direcciones IP públicas directamente a los terminales de los usuarios internos.`],"b"),

q("T1-079","PP-79","IV",10,
`¿Cuál es una función de los terminadores en una topología física de bus?`,
[`Amplificar la señal para que llegue a los nodos más lejanos.`,`Absorber la energía de la señal al final de la transmisión y evitar interferencias causadas por la reflexión de la señal.`,`Asignar automáticamente direcciones IP a los nodos.`,`Cifrar el tráfico para que no sea interceptado.`],"b"),

q("T1-080","PP-80","IV",null,
`El estándar IEEE 802.1Q es un estándar internacional para el etiquetado de VLANs (Virtual LANs) en redes Ethernet. ¿Qué campo de la cabecera 802.1Q (VLAN) permite definir 8 niveles de prioridad de tráfico (Class of Service)?`,
[`VID (VLAN ID).`,`CFI (Canonical Format Indicator).`,`PCP (Priority Code Point).`,`TPID (Tag Protocol Identifier).`],"c"),

// ---------------------- Preguntas de reserva (Primera parte) ----------------------

q("T1-R01","PP-R1","I",6,
`En relación con la Agenda España Digital 2026, indique la respuesta correcta:`,
[`La Dirección General del Dato es la entidad ejecutora de las iniciativas propuestas en los distintos ejes de acción del Plan de Impulso de los Espacios de Datos Sectoriales.`,`Una de las prioridades de la Estrategia de Tecnologías Cuánticas de España es demostrar el impacto de la sensórica y metrología cuánticas.`,`La coordinación del Proyecto ALIA está a cargo de la Agencia Española de Supervisión de la Inteligencia Artificial.`,`Actúa en dos dimensiones fundamentales: infraestructuras y tecnología, y servicios públicos.`],"b"),

q("T1-R02","PP-R2","IV",5,
`De acuerdo con el CCN-CERT, solo se autorizan los métodos de Key Exchange que proporcionen una fortaleza de seguridad de, al menos:`,
[`192 bits.`,`128 bits.`,`112 bits.`,`256 bits.`],"c"),

q("T1-R03","PP-R3","I",5,
`De conformidad con el artículo 79 de la Ley 4/2023, de 28 de febrero, para la igualdad real y efectiva de las personas trans y para la garantía de los derechos de las personas LGTBI, ¿cuál de las siguientes infracciones se califica como grave?`,
[`La obstrucción o negativa absoluta a la actuación de los servicios de inspección correspondientes en el cumplimiento de los mandatos establecidos en esta ley.`,`El acoso discriminatorio, cuando no constituya infracción penal, por razón de orientación e identidad sexual, expresión de género o características sexuales.`,`La elaboración, utilización o difusión en centros educativos de libros de texto y materiales didácticos que presenten a las personas como superiores o inferiores en dignidad humana en función de su orientación e identidad sexual, expresión de género o características sexuales.`,`La victimización secundaria, entendida como el incumplimiento por parte de las Administraciones públicas de las obligaciones de atención previstas en esta ley que den lugar a un nuevo daño psicológico para la víctima.`],"a"),

q("T1-R04","PP-R4","II",3,
`¿Cuál de los siguientes algoritmos de ordenación se ejecuta en tiempo lineal?`,
[`Heapsort.`,`Mergesort.`,`Radix.`,`Quicksort.`],"c"),

q("T1-R05","PP-R5","IV",6,
`¿Cuántos canales Bluetooth Low Energy (LE) utiliza el mecanismo Extended Advertising introducido en Bluetooth Core 5.0?`,
[`3 canales.`,`22 canales.`,`37 canales.`,`40 canales.`],"d"),

// ============================ SUPUESTO I ============================

q("T1-081","S1-1","III",3,
`Se desea garantizar en la base de datos que el campo DNI de la tabla ALUMNO no contenga valores duplicados, conforme al modelo de datos definido y asegurando el máximo rendimiento en consultas de búsqueda por dicho campo. ¿Cuál es la sentencia correcta en Oracle?`,
[`CREATE INDEX idx_dni ON ALUMNO (dni);`,`ALTER TABLE ALUMNO ADD CONSTRAINT dni_unique UNIQUE (dni);`,`ALTER TABLE ALUMNO MODIFY dni PRIMARY KEY;`,`CREATE VIEW v_alumno AS SELECT DISTINCT dni FROM ALUMNO;`],"b"),

q("T1-082","S1-2","III",3,
`El equipo técnico desea consultar en la base de datos solamente los datos de todos los alumnos que tienen matrículas asociadas. ¿Cuál de las siguientes consultas SQL en Oracle es correcta conforme al modelo de datos?`,
[`SELECT * FROM ALUMNO, MATRICULA;`,`SELECT * FROM ALUMNO INNER JOIN MATRICULA ON ALUMNO.id_alumno = MATRICULA.id_alumno;`,`SELECT * FROM ALUMNO WHERE id_alumno IN MATRICULA;`,`SELECT * FROM MATRICULA WHERE ALUMNO.id_alumno = MATRICULA.id_alumno;`],"b"),

q("T1-083","S1-3","III",3,
`Se quiere obtener de la base de datos el número total de matrículas por programa formativo. ¿Cuál de las siguientes consultas SQL en Oracle cumple correctamente este requisito?`,
[`SELECT COUNT(*) FROM MATRICULA GROUP id_programa;`,`SELECT id_programa, COUNT(id_programa) FROM MATRICULA;`,`SELECT id_programa, COUNT(*) FROM MATRICULA GROUP BY id_programa;`,`SELECT id_programa, SUM(*) FROM MATRICULA GROUP BY id_programa;`],"c"),

q("T1-084","S1-4","III",null,
`Se le solicita crear un controlador REST que permita obtener todos los alumnos registrados mediante HTTP GET en Spring Boot. ¿Cuál es la implementación correcta?`,
[`@RestController
public class AlumnoController {
@GetMapping("/alumnos")
public List<Alumno> obtenerAlumnos() { return repository.findAll(); } }`,
`@Controller
public class AlumnoController {
@Get("/alumnos")
public List<Alumno> obtenerAlumnos() { return repository.get(); } }`,
`@WebController
public class AlumnoController { return repository.getAll(); }`,
`@Rest
public class AlumnoController {}`],"a"),

q("T1-085","S1-5","III",9,
`El sistema incluye un método que lanza una excepción cuando se recibe un valor inválido desde el backend:
<<<
public class AlumnoService {
 public int obtenerMatriculas(int matriculas) {
 if (matriculas < 0) {
 throw new IllegalArgumentException();
 }
 return matriculas;
 }
}
>>>
Se le pide verificar mediante JUnit 6 que la excepción se lanza correctamente. ¿Cuál es la prueba correcta?`,
[`@Test void testException() {
 AlumnoService service = new AlumnoService();
 assertEquals(IllegalArgumentException.class,
 service.obtenerMatriculas(-1));
}`,
`@Test void testException() {
 AlumnoService service = new AlumnoService();
 assertThrows(IllegalArgumentException.class,
 () -> service.obtenerMatriculas(-1));
}`,
`@Test void testException() {
 AlumnoService service = new AlumnoService();
 service.obtenerMatriculas(-1);
}`,
`@Test void testException() {
 assertThrows(Exception.class);
}`],"b"),

q("T1-086","S1-6","III",2,
`El equipo técnico implementa la siguiente clase Java para comparar el identificador de un alumno con un valor específico recibido desde un servicio REST:
<<<
public class Alumno {
 private int idAlumno;
 public boolean esAlumno(int id) {
 if (idAlumno.equals(id)) {
 return true;
 }
 return false;
 }
}
>>>
¿Qué ocurrirá al ejecutar el comando javac Alumno.java ?`,
[`Se producirá error de compilación porque el tipo int no tiene método equals().`,`El código compilará correctamente y funcionará correctamente.`,`Se producirá error de ejecución, pero no de compilación.`,`Se producirá error porque el método equals() solo funciona en Java 18 o superior.`],"a"),

q("T1-087","S1-7","III",null,
`Se necesita ejecutar la aplicación Spring Boot. ¿Cuál es el comando de Maven correcto?`,
[`mvn spring-boot:launch`,`mvn run spring-boot`,`mvn spring-boot:run`,`mvn launch spring-boot`],"c"),

q("T1-088","S1-8","III",5,
`En una primera fase de pruebas se detecta un comportamiento erróneo en la aplicación de .NET y se toma la decisión de incluir trazas en ella. ¿Cuál de las siguientes opciones sería la forma correcta de hacerlo?`,
[`logger.Log(“Ejecución del método finalizada”);`,`logger.LogWarn(“Ejecución del método finalizada con errores”);`,`logger.LogInformation(“Ejecución del método finalizada correctamente.”);`,`logger.Error(“Ejecución del método incorrecta”);`],"c"),

q("T1-089","S1-9","III",5,
`El equipo técnico ha decidido modificar la aplicación desarrollada en C# y .NET con métodos que empleen programación asíncrona. ¿Cuál sería la forma correcta de definir un método "DevolverDato"?`,
[`Thread int DevolverDato()`,`async Task DevolverDato()`,`async Thread<int> DevolverDato()`,`await int DevolverDato()`],"b"),

q("T1-090","S1-10","III",7,
`El equipo técnico necesita definir una estructura HTML5 válida que incluya un contenedor para mostrar el listado de alumnos, cumpliendo el estándar HTML5 W3C y asegurando compatibilidad con navegadores modernos utilizados en el Ministerio. ¿Cuál de las siguientes estructuras es correcta?`,
[`<html><body><div id="alumnos"></div></body></html>`,`<!DOCTYPE html><html><head><title>EducaData</title></head><body><div id="alumnos"></div></body></html>`,`<html version="5"><body><container id="alumnos"></container></body></html>`,`<!HTML5><body><div id="alumnos"></div></body>`],"b"),

q("T1-091","S1-11","III",7,
`Se debe garantizar que los documentos XML generados estén bien formados conforme a la especificación XML 1.0 para permitir su procesamiento correcto por sistemas externos. ¿Cuál de los siguientes fragmentos XML está bien formado?`,
[`<?xml version="1.0" encoding="UTF-8"?><alumno><id_alumno>10</nombre><nombre>Juan Pérez</nombre></alumno>`,`<?xml version="1.0" encoding="UTF-8"?><alumno><id_alumno>10</id_alumno><nombre>Juan Pérez</nombre></alumno>`,`<?xml version="1.0" encoding="UTF-8"?><alumno><id_alumno>10</id_alumno><nombre>Juan Pérez</nombre>`,`<?xml version="1.0" encoding="UTF-8"?><alumno><id_alumno>10</id_alumno><nombre>Juan Pérez</id_alumno></alumno>`],"b"),

q("T1-092","S1-12","III",7,
`También se le pide incluir un atributo id_alumno en el elemento <alumno>, garantizando que el documento XML sea válido. ¿Cuál de los siguientes fragmentos XML lo implementaría correctamente?`,
[`<?xml version="1.0" encoding="UTF-8"?><alumno id_alumno:"10"><nombre>Juan Pérez</nombre></alumno>`,`<?xml version="1.0" encoding="UTF-8"?><alumno id_alumno=10><nombre>Juan Pérez</nombre></alumno>`,`<?xml version="1.0" encoding="UTF-8"?><alumno id_alumno="10"><nombre>Juan Pérez</nombre></alumno>`,`<?xml version="1.0" encoding="UTF-8"?><alumno>id_alumno="10"<nombre>Juan Pérez</nombre></alumno>`],"c"),

q("T1-093","S1-13","III",7,
`Le piden ejecutar una llamada REST al backend Spring Boot utilizando JavaScript para obtener el listado de alumnos desde el endpoint "http://localhost:8080/alumnos". ¿Cuál es el código correcto?`,
[`fetch("http://localhost:8080/alumnos").then(response => response.json()).then(data => console.log(data));`,`get("http://localhost:8080/alumnos");`,`http.get("http://localhost:8080/alumnos");`,`request.fetch("/alumnos");`],"a"),

// INDEFINIDO: podría ser II-6 (fundamentos de IA) o III-2 (programación básica)
q("T1-094","S1-14","INDEFINIDO",null,
`Se necesita cargar la librería TensorFlow en Python para poder definir un modelo de red neuronal conforme al diseño del sistema. ¿Cuál es la instrucción correcta?`,
[`import tensorflow as tf`,`include tensorflow`,`load tensorflow`,`using tensorflow`],"a"),

q("T1-095","S1-15","III",7,
`Se requiere mejorar la experiencia del usuario permitiendo interacción dinámica en EDUCA-DATA 2030. ¿Qué lenguaje permite implementar esta funcionalidad, de forma que los navegadores Google Chrome, Microsoft Edge y Mozilla Firefox la ejecuten de forma nativa?`,
[`Python 3.11`,`Oracle SQL`,`Java JDK 17`,`JavaScript ECMAScript 2022`],"d"),

q("T1-096","S1-16","III",6,
`El sistema implementa un Web Service REST que permite registrar un nuevo alumno en la base de datos. Lo utiliza una aplicación administrativa que envía una solicitud al backend para crear el nuevo registro. Tras crear correctamente el recurso en la base de datos, el Web Service debe devolver el código HTTP adecuado conforme a los estándares REST. ¿Cuál es el código de estado HTTP que existe específicamente para responder a este caso?`,
[`200 OK`,`201 Created`,`204 No Content`,`202 Accepted`],"b"),

q("T1-097","S1-17","III",8,
`Se debe implementar correctamente la estructura del contenido principal del aplicativo, garantizando accesibilidad a usuarios que utilizan tecnologías de asistencia como lectores de pantalla. ¿Qué actuación se recomienda en las pautas de accesibilidad WCAG 2.1?`,
[`Utilizar tablas HTML <table> para estructurar todo el contenido.`,`Utilizar únicamente etiquetas <div> con atributos class para facilitar el diseño visual.`,`Utilizar etiquetas semánticas HTML5 como <main>, <section> y <header> para estructurar el contenido.`,`Utilizar únicamente estilos CSS para definir visualmente la estructura del contenido.`],"c"),

q("T1-098","S1-18","III",8,
`Se quiere desarrollar un menú desplegable personalizado para el frontend de la aplicación. ¿Qué atributo es imprescindible para que un lector de pantalla informe al usuario de que el menú está desplegado?`,
[`aria-expanded="true"`,`role="dropdown-status"`,`alt="menu-state"`,`tabindex="1"`],"a"),

q("T1-099","S1-19","III",9,
`Se ha incorporado un nuevo miembro al equipo y en la preparación de su entorno de desarrollo local, después de clonar el repositorio, ha ejecutado el comando git fetch. ¿Qué hace este comando?`,
[`Descarga objetos y referencias del remoto y fusiona automáticamente esos cambios en la rama actual.`,`Envía (sube) los commits locales al remoto y actualiza la rama remota correspondiente.`,`Sustituye el historial local por el del remoto, reescribiendo commits locales para que coincidan con el remoto.`,`Descarga objetos y referencias del remoto y actualiza las ramas de seguimiento remoto, registrando lo obtenido en .git/FETCH_HEAD, sin integrar cambios en la rama actual.`],"d"),

q("T1-100","S1-20","III",8,
`¿Cuál de estas opciones recomienda OWASP para prevenir ataques XSS en la aplicación?`,
[`Validar y escapar correctamente los datos antes de mostrarlos en el navegador.`,`Utilizar conexiones HTTP entre cliente y servidor.`,`Alojar la aplicación en servidores con redundancia física y tolerancia a fallos.`,`Almacenar los datos únicamente en Oracle Database 19c.`],"a"),

// ---------------------- Preguntas de reserva (Supuesto I) ----------------------

q("T1-R06","S1-R1","III",9,
`Se ha optado por utilizar GitHub como repositorio de código, con vistas a usar workflows de GitHub Actions. ¿Dónde deben almacenarse los ficheros de workflows y qué extensión deben tener?`,
[`En .github/actions y con extensión .yml`,`En .github/workflows y con extensión .yml o .yaml`,`En workflows/ (raíz del repositorio) y con extensión .json`,`En .git/workflows y con extensión .yaml`],"b"),

q("T1-R07","S1-R2","III",null,
`Para el mantenimiento de la aplicación, se requiere ejecutar un código de limpieza cuando el motor Catalina de Tomcat se detenga por completo, pero antes de que la máquina virtual de Java finalice. ¿Cuál es la opción correcta para ello?`,
[`Registrar un shutdown hook.`,`Usar una anotación @PreDestroy en la clase del código de limpieza.`,`Implementar un LifecycleListener y registrarlo en el elemento <server> del fichero "server.xml".`,`Definir en Tomcat una Valve personalizada en el elemento <Server> con el método de limpieza.`],"ANULADA"),

q("T1-R08","S1-R3","III",9,
`Se va a impartir un taller de formación de Git a los miembros que desconocen su estructura y funcionamiento. ¿Cuál de las siguientes opciones enumera correctamente los 4 tipos de datos que componen el modelo de datos de Git?`,
[`Objects, References, Index y Reflogs.`,`Commits, Trees, Blobs, y Tags.`,`Objects, References, Trees y Tags.`,`File, Directory, Commit y Branch.`],"a"),

q("T1-R09","S1-R4","II",3,
`Tras un debate sobre cómo resolver un problema en la aplicación, se ha optado por utilizar un algoritmo greedy (voraz). Este algoritmo:`,
[`Siempre alcanza la solución más óptima.`,`Siempre toma la decisión que parece más buena en el momento.`,`Solo se puede aplicar para resolver problemas de selección de actividades.`,`Resuelve el problema dividiéndolo en subproblemas pequeños y combinando sus soluciones.`],"b"),

// INDEFINIDO: podría ser III-3 (lenguajes de consulta, SQL) o IV-2 (gestión de bases de datos)
q("T1-R10","S1-R5","INDEFINIDO",null,
`El equipo técnico necesita crear un usuario en Oracle llamado EDUCA_USER con contraseña segura, conforme a los requisitos del sistema, para que la aplicación pueda conectarse a la base de datos. ¿Cuál es la sentencia correcta en Oracle?`,
[`REGISTER USER EDUCA_USER IDENTIFIED BY password123;`,`ADD USER EDUCA_USER PASSWORD password123;`,`NEW USER EDUCA_USER IDENTIFIED password123;`,`CREATE USER EDUCA_USER IDENTIFIED BY password123;`],"d"),

// ============================ SUPUESTO II ============================

q("T1-101","S2-1","IV",7,
`Se le asigna la gestión de la red interna 10.30.16.0/20. Si la VLAN 10 usa la primera subred del rango de direccionamiento de esa red, con 25 bits de máscara de red, ¿cuáles son su dirección de red y broadcast, respectivamente?`,
[`10.30.16.0 y 10.30.16.191`,`10.30.16.1 y 10.30.16.191`,`10.30.16.1 y 10.30.16.127`,`10.30.16.0 y 10.30.16.127`],"d"),

q("T1-102","S2-2","IV",7,
`También se le solicita el número máximo de hosts disponibles de la red interna 10.30.16.0/20, indique la respuesta correcta:`,
[`254`,`1022`,`4094`,`8190`],"c"),

q("T1-103","S2-3","IV",7,
`Se le pide segmentar la subred 10.30.24.0/21 en 4 subredes de igual tamaño. ¿Cuál será la dirección de red y la máscara de la tercera subred?`,
[`10.30.28.0/22`,`10.30.26.0/23`,`10.30.28.0/23`,`10.30.28.0/24`],"c"),

q("T1-104","S2-4","IV",null,
`En la SVI (Switched Virtual Interface) de la VLAN 10 del router de distribución, ¿qué comando de Cisco IOS 15.x habilita el DHCP relay hacia el servidor 10.30.20.5?`,
[`ip helper-address 10.30.20.5`,`ip dhcp server 10.30.20.5`,`service dhcp forward 10.30.20.5`,`relay dhcp 10.30.20.5`],"a",
`En un momento determinado, la web del Ministerio deja de estar accesible. A continuación, deberá comprobar posibles problemas de servicio, rutas, puertos y/o filtrado entre máquinas.`),

q("T1-105","S2-5","IV",null,
`También le preguntan qué comando usaría para ver la tabla de enrutamiento en el servidor web01 (RHEL):`,
[`route print`,`netstat -p tcp`,`ip route show`,`tracert -r`],"c"),

q("T1-106","S2-6","IV",1,
`Para habilitar el servicio nginx automáticamente en el arranque del servidor web01, ¿qué orden de systemd resulta adecuada?`,
[`systemctl enable nginx`,`systemctl autostart nginx`,`service nginx start-enable`,`systemctl run nginx -onboot`],"a"),

q("T1-107","S2-7","IV",3,
`En el servidor web01, un contenedor con ID "3f7" está consumiendo demasiados recursos y debe interrumpirse inmediatamente. ¿Cuál es el comando que debe ejecutar?`,
[`docker kill 3f7`,`docker end 3f7`,`docker interrupt 3f7`,`docker block 3f7`],"a"),

q("T1-108","S2-8","IV",3,
`Adicionalmente, habiendo comprobado que ya no es necesario, le solicitan eliminarlo también. ¿Cuál es el comando a ejecutar?`,
[`docker delete 3f7`,`docker rm 3f7`,`docker eliminate 3f7`,`docker excise 3f7`],"b"),

q("T1-109","S2-9","IV",3,
`Se necesita descargar una imagen desde Docker Hub, ¿qué comando utilizaría para descargar la imagen “ImagenA” al equipo local?`,
[`docker download ImagenA`,`docker get ImagenA`,`docker images ImagenA`,`docker pull ImagenA`],"d"),

q("T1-110","S2-10","IV",9,
`Se quiere comprobar si el servicio HTTPS está permitido en la zona pública del cortafuegos del servidor web01. ¿Qué comando ofrece la verificación correcta?`,
[`firewall-cmd --zone=public --list-services`,`firewall-cmd --get-active-zones=public`,`firewall-cmd --list-ports`,`iptables -L -n nat`],"a"),

q("T1-111","S2-11","IV",null,
`Desde web01 se le pide verificar qué ruta efectiva (interfaz/next hop) usa el kernel para llegar a db01 (10.30.20.30). ¿Qué orden sería la adecuada?`,
[`ip route neigh 10.30.20.30`,`ip route get 10.30.20.30`,`ip net show 10.30.20.30`,`ip route net 10.30.20.30`],"b"),

q("T1-112","S2-12","IV",null,
`Le piden probar conectividad de capa 4 (TCP connect) desde web01 a db01 (10.30.20.30:3306) sin cliente MySQL. ¿Qué sonda simple es adecuada?`,
[`curl -vk https://10.30.20.30:3306`,`nc -vz 10.30.20.30 3306`,`telnet 10.30.20.30 3306/udp`,`ping 10.30.20.30 -p 3306`],"b"),

q("T1-113","S2-13","IV",null,
`Le solicitan listar rápidamente los puertos en escucha del sistema. En RHEL, ¿cuál indicaría que es un comando válido?`,
[`route -n`,`arp -an`,`hostnamectl`,`ss -ltn`],"d"),

q("T1-114","S2-14","IV",2,
`¿Qué opción refleja correctamente la estrategia 3-2-1?`,
[`3 copias de los datos, en 2 soportes fuera de la sede, con 1 copia cifrada.`,`3 copias de los datos, en 2 servidores fuera de la sede, con 1 copia en nube.`,`3 copias de los datos, en 2 soportes distintos, con 1 copia fuera de la sede.`,`3 copias de los datos, en 2 soportes distintos, con 1 copia cifrada.`],"c",
`En los servidores RHEL 8.8 se usa RAID por hardware y LVM para la gestión de volúmenes de datos. Para la gestión de copias de seguridad se usa el producto Veeam Backup y se sigue la política de copias 3-2-1, usando estrategias basadas en snapshots y backups. Los servidores RHEL deberán seguir las recomendaciones de seguridad del CCN-CERT.`),

q("T1-115","S2-15","IV",2,
`Se necesita generar una copia de seguridad en formato de compresión .tar.gz, del directorio “/srv/app/config/”, en un fichero llamado “config_backup.tar.gz”. El comando correcto es:`,
[`tar -xzf config_backup.tar.gz /srv/app/config/`,`tar -czf config_backup.tar.gz /srv/app/config/`,`gzip -cf /srv/app/config/ > config_backup.tar`,`zip -r config_backup.tar.gz /srv/app/config/`],"b"),

q("T1-116","S2-16","IV",5,
`Para el cumplimiento de normativas de seguridad, en RHEL se quiere realizar una auditoría detallada que permita monitorizar accesos y modificaciones a archivos o directorios, basándose en reglas de auditoria preconfiguradas. ¿Qué componente del sistema diría que está diseñado para ello?`,
[`traceguardian`,`top`,`journalctl`,`auditd`],"d"),

q("T1-117","S2-17","IV",3,
`Se desea reforzar la seguridad en el correo. Para IMAP seguro (IMAPS), ¿qué puerto estándar, indicado por IANA, debe exponerse?`,
[`143`,`110`,`995`,`993`],"d"),

q("T1-118","S2-18","IV",4,
`En el servidor de Windows Server 2019, se quiere agregar un usuario a un grupo global desde el Controlador de Dominio (DC), ¿qué herramienta gráfica nativa usaría?`,
[`Active Directory Users and Computers (dsa.msc).`,`Local Users and Groups en el DC (lusrmgr.msc).`,`Panel de control de cuentas de usuario (netplwiz).`,`Administrador de certificados (certmgr.msc) del equipo.`],"a"),

q("T1-119","S2-19","IV",1,
`Se necesita instalar un nuevo controlador de dominio en un servidor Windows Server 2019, ¿qué comando cmdlet de PowerShell permite instalar el rol de Servicios de Dominio de Active Directory (AD)?`,
[`Add-ADDSRole AD-Domain-Services -IncludeManagementTools`,`Install-ADDSForest -IncludeManagementTools`,`Install-WindowsFeature -name AD-Domain-Services -IncludeManagementTools`,`New-ADDomainService -IncludeManagementTools`],"c"),

q("T1-120","S2-20","IV",1,
`En Windows 11, le piden copiar todo el contenido de un directorio de origen, “C:\\DirectorioA”, en un directorio de destino existente, “C:\\DirectorioB”, de forma recursiva. ¿Qué comando cmdlet de PowerShell le permite hacer lo solicitado?`,
[`Copy-Item “C:\\DirectorioA\\*” “C:\\DirectorioB” -Recursive`,`Copy-Path “C:\\DirectorioA\\*” “C:\\DirectorioB” -Recurse`,`Copy-Item -Path “C:\\DirectorioA\\*” -Destination “C:\\DirectorioB” -Recurse`,`Copy-Path “C:\\DirectorioA\\*” -Destination “C:\\DirectorioB” -Recursive`],"c"),

// ---------------------- Preguntas de reserva (Supuesto II) ----------------------

q("T1-R11","S2-R1","IV",9,
`En el servidor db01 (RHEL 8.8), se desea añadir de forma persistente una regla que permita el acceso al puerto 3306/TCP solo desde la DMZ 172.19.50.0/27. La zona efectiva del servidor es public. La activación en tiempo de ejecución se realizará posteriormente según el procedimiento estándar. ¿Qué comando añade la regla persistente correcta en la zona public?`,
[`firewall-cmd --permanent --zone=public --add-rich-rule='rule family="ipv4" address="172.19.50.0/27" port protocol="tcp" port number="3306" accept'`,`firewall-cmd --permanent-direct --zone=public --add-rich-rule='rule ip="ipv4" address="172.19.50.0/27" protocol="tcp" port="3306" accept'`,`firewall-cmd --permanent-direct --add-rule='rule ip="ipv4" source address="172.19.50.0/27" protocol="tcp" port number="3306" accept'`,`firewall-cmd --permanent --zone=public --add-rich-rule='rule family="ipv4" source address="172.19.50.0/27" port protocol="tcp" port="3306" accept'`],"d"),

q("T1-R12","S2-R2","IV",null,
`¿Qué ajuste de sysctl del kernel resulta adecuado para mitigar ataques de suplantación de IP (IP spoofing) mediante filtrado de ruta inversa en RHEL 8.8?`,
[`Activar net.ipv4.ip_forward`,`Configurar net.ipv4.conf.all.rp_filter=1`,`Deshabilitar net.ipv4.tcp_syncookies`,`Activar net.ipv4.conf.all.accept_ra=1`],"b"),

q("T1-R13","S2-R3","IV",9,
`En un equipo Windows 11 de la red de usuarios, necesita añadir una regla de firewall de Windows Defender llamada "Puerto8443" para permitir conexiones entrantes TCP al puerto 8443. ¿Cuál es el comando correcto que ejecutaría desde la línea de comandos con privilegios de administrador?`,
[`netsh advfirewall firewall create rule name="Puerto8443" dir=in action=permit protocol=TCP localport=8443`,`netsh firewall add portopening TCP 8443 "Puerto8443" dir=in action=permit`,`netsh advfirewall set rule name="Puerto8443" dir=in action=allow protocol=TCP localport=8443`,`netsh advfirewall firewall add rule name="Puerto8443" dir=in action=allow protocol=TCP localport=8443`],"d"),

q("T1-R14","S2-R4","IV",null,
`Tras la instalación del nuevo controlador de dominio en Windows Server 2019, se observa que presenta errores de replicación. ¿Qué comando le permitiría obtener un resumen del estado de replicación entre controladores de dominio?`,
[`dcdiag /q`,`netdom query fsmo`,`repadmin /replsummary`,`nltest /sc_verify`],"c"),

q("T1-R15","S2-R5","IV",2,
`En db01 (RHEL 8.8) existe un grupo de volúmenes LVM2 llamado vg_datos con 200 GiB libres. El volumen lógico lv_contenido (actualmente 500 GiB) contiene un sistema de ficheros XFS montado en /contenido. No hay snapshots activos. Se requiere ampliar la capacidad disponible en /contenido hasta 600 GiB, sin cambiar el punto de montaje ni la estructura del volumen y sin añadir discos nuevos. ¿Cuál es la secuencia de acciones correcta a nivel lógico para realizar la ampliación?`,
[`Crear un volumen lógico nuevo de 600 GiB, formatearlo y sustituir el actual en /etc/fstab.`,`Crear un snapshot del volumen lógico, montar el snapshot y ejecutar la ampliación sobre el snapshot.`,`Extender el volumen lógico a 600 GiB y, a continuación, ampliar en línea el sistema de ficheros XFS sobre /contenido.`,`Añadir un PV nuevo al grupo vg_datos y ejecutar fsck sobre /contenido antes de ampliar el sistema de ficheros.`],"c"),

    ]
  };

  (window.TESTS = window.TESTS || []).push(T);
})();
