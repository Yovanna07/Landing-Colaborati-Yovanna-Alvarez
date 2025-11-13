import React from "react";
import { useState } from "react";


//create your first component
const Home = () => {
	const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

	const tareasPorDia = {
		Lunes: [
			'☀️ Despertar y desayuno',
			'🎒 Llevar a Sofía al cole',
			'📚 Estudiar',
			'🥗 Preparar comida',
			'🏊‍♀️ Natación con Sofía',
			'💆‍♀️ Tiempo para mí'
		],

		Martes: [
			'☀️ Despertar y desayuno',
			'🎒 Llevar a Sofía al cole',
			'📚 Estudiar',
			'🥗 Preparar comida',
			'🛒 Ir al supermercado',
			'💆‍♀️ Relajarme'
		],

		Miércoles: [
			'☀️ Despertar y desayuno',
			'🎒 Llevar a Sofía al cole',
			'📚 Estudiar',
			'🥗 Preparar comida',
			'🏊‍♀️ Natación con Sofía',
			'💆‍♀️ Yoga'
		],

		Jueves: [
			'☀️ Despertar y desayuno',
			'🎒 Llevar a Sofía al cole',
			'📚 Estudiar',
			'🥗 Preparar comida',
			'🤸‍♀️ Gimnasia con Sofía',
			'🏥 Cita médica 17:30'
		],

		Viernes: [
			'☀️ Despertar y desayuno',
			'🎒 Llevar a Sofía al cole',
			'📚 Estudiar',
			'🥗 Preparar comida',
			'🤸‍♀️ Gimnasia con Sofía',
			'💆‍♀️ Preparar fin de semana'
		],

		Sábado: [
			'🥞 Desayuno en familia',
			'🎨 Actividad familiar',
			'🍕 Comida especial',
			'🎬 Película juntos',
			'💕 Tiempo en familia'
		],

		Domingo: [
			'🥞 Desayuno relajado',
			'🚴‍♀️ Paseo familiar',
			'🍽️ Comida casera',
			'📖 Leer con Sofía',
			'🌅 Planificar la semana'
		],
	};


	const [diaActual, setDiaActual] = useState('Lunes');
	const [tareasCompletadas, setTareasCompletadas] = useState([]);

	const marcarTarea = (index) => {
		if (tareasCompletadas.includes(index)) {
			setTareasCompletadas(tareasCompletadas.filter(i => i !== index));
		} else {
			setTareasCompletadas([...tareasCompletadas, index]);
		}
	};

	const cambiarDia = (dia) => {
		setDiaActual(dia);
		setTareasCompletadas([]);
	};

	const tareas = tareasPorDia[diaActual];
	const porcentaje = Math.round((tareasCompletadas.length / tareas.length) * 100);
	return (
		<div className="app">
			<div className="contenedor"></div>

			<div className="titulo">
				<h1>💕 La Agenda de Mamá 💕</h1>
				<p>Organizando mi día con amor</p>
			</div>

			<div className="dias">
				{dias.map(dia => (
					<button
						key={dia}
						onClick={() => cambiarDia(dia)}
						className={diaActual === dia ? 'dia-boton activo' : 'dia-boton'}
					> {dia}
					</button>
				))}
			</div>

			<div className="progreso">
				<p>Progreso del día: <strong>{porcentaje}%</strong></p>
				<div className="barra">
					<div className="barra-llena" style={{ width: `${porcentaje}%` }}></div>
				</div>
			</div>

			<div className="tareas">
				{tareas.map((tarea, index) => (
					<div
						key={index}
						onClick={() => marcarTarea(index)}
						className={tareasCompletadas.includes(index) ? 'tarea completada' : 'tarea'}>
						<span className="check">{tareasCompletadas.includes(index) ? '✓' : '○'}</span>
						<span className="texto">{tarea}</span>
					</div>
				))}
			</div>

			<div className="mensaje">
				{diaActual === 'Sábado' || diaActual === 'Domingo'
					? '¡Disfruta tu tiempo en familia! 👨‍👩‍👧'
					: '¡Eres una súper mamá! 💪✨'}
			</div>
		</div>
	);
};

export default Home;