# Cierre de la colección 2026

Los tres grupos abren con **Salvado fui**, seguida de **La alabanza**. La alabanza reutiliza exactamente el contenido y la ilustración de la clase existente de Adolescentes; no se duplica ni se reescribe.

Salvado fui se organiza en la historia de Adán y el escondite; cinco momentos del recorrido hacia Cristo; ocho puntos clave; tres secciones para profundizar; conclusión, aplicación y los doce pasajes citados en el PDF. Su ilustración es una cruz geométrica dorada con paño blanco y cadena rota, guardada en `atlas-i.webp`, que utiliza el motor de animación existente.

Totales: 20 clases en Adolescentes, 17 en Grupo Intermedio y 17 en Grupo Grande. La clase nueva está compartida mediante asociaciones, con un solo objeto de contenido en `server/lessons-cierre-2026.js`.

No requiere migraciones ni variables de entorno nuevas. El PDF original no se publica entre los archivos estáticos. Las clases mantienen la autenticación y aprobación obligatorias.

Verificar `npm test` y `npm run build`; luego ingresar con una cuenta aprobada de cada grupo, revisar el catálogo, las referencias y las animaciones de ambas clases. El enlace directo de la clase nueva es `/#salvado-fui`; el de alabanza sigue siendo `/#alabanza`.
