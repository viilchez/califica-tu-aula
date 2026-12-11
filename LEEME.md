# Califica tu aula

Ayuda web para completar el registro de evaluación de 5 años.

## Qué hace

- Abre el registro y el banco de conclusiones en el navegador.
- Abre el recorrido **por área**: evalúa una competencia en los estudiantes, avanza a la siguiente competencia pendiente y continúa con las áreas restantes. También permite cambiar a **por estudiante**.
- Ofrece conclusiones sugeridas según la competencia y el nivel AD, A, B o C; también permite escribir o adaptar el texto manualmente.
- Guarda el avance en el navegador para poder continuar después, al volver a cargar los mismos archivos.
- Permite sortear estudiantes que aún no tienen una evaluación y asignarles en grupo el mismo nivel y una misma conclusión, previa revisión.
- Cuando estén completas todas las evaluaciones, descarga el registro con el mismo nombre del archivo cargado.

## Para comenzar

1. Abre la dirección web de la app.
2. Elige `RegNotas_14185240_20_A22026_T3_61722.xlsx` como Registro de notas.
3. Elige `Conclusiones 5 años 2025.xlsx` como Conclusiones descriptivas.
4. Pulsa **Continuar**.
5. Elige **Por estudiante** para completar las competencias de cada niño o **Por área** para evaluar una competencia en todos los niños antes de pasar a otra.
6. Marca el nivel que determinó la docente y revisa las sugerencias. Puede elegir una, modificarla o escribir una conclusión propia.
7. Al completar el registro, pulsa **Descargar Excel** y sube ese archivo a la plataforma de evaluación.

El botón **A varios** sirve para estudiantes sin evaluación en la competencia elegida. Se puede sortear una misma conclusión para todo el grupo o sortear una conclusión por estudiante. La vista previa muestra cada nombre, nivel y texto que recibirá antes de confirmar. También permite incluir a todos los estudiantes pendientes. No sobrescribe evaluaciones que ya tengan un nivel o una conclusión.

## Datos y privacidad

La página no contiene la lista de estudiantes ni los archivos originales. JSZip y el procesamiento se ejecutan en el navegador; los Excel no se envían a un servidor. Solo el avance se guarda en ese navegador. Al volver otro día, hay que seleccionar nuevamente ambos Excel para retomar el trabajo guardado.

La app se publica como sitio estático. El código de la app es público; la lista del aula y los Excel originales no se incluyen en este sitio.

## Archivo de conclusiones

El banco proporcionado no contiene conclusiones para **Desarrollo de TIC** ni **Gestión del aprendizaje**. La app incorpora cinco propuestas por nivel (AD, A, B y C) para cada una de esas competencias, basadas en los desempeños del Programa curricular de Educación Inicial del Ministerio de Educación. La docente debe revisar y ajustar cada propuesta a lo observado; también puede redactar una conclusión manual.

Referencias curriculares: [Desarrollo de TIC](https://www.minedu.gob.pe/curriculo/pdf/programa-curricular-educacion-inicial.pdf#page=202) y [Gestión del aprendizaje autónomo](https://www.minedu.gob.pe/curriculo/pdf/programa-curricular-educacion-inicial.pdf#page=212).

## Archivos de esta app

- `index.html`, `styles.css` y `app.js`: interfaz y funcionamiento.
- `jszip.min.js`: biblioteca local para leer y escribir libros Excel en el navegador.
- `LICENSE-jszip.txt`: licencia de JSZip.

