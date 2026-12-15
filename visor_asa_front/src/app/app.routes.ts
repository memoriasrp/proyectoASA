import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Inicio } from './components/inicio/inicio';
import { Mapa } from './components/mapa/mapa';
import { Menus } from './components/menus/menus';
import { Usuarios } from './components/usuarios/usuarios';
import { TipoUsuarios } from './components/tipo-usuarios/tipo-usuarios';
import { PermisoPantallas } from './components/permiso-pantallas/permiso-pantallas';
import { Socios } from './components/vbcoop/socios/socios';
import { Aportaciones } from './components/sbs/aportaciones/aportaciones';
import { Creditos } from './components/sbs/creditos/creditos';
import { Ahorros } from './components/sbs/ahorros/ahorros';
import { Dpfs } from './components/sbs/dpfs/dpfs';
import { AsignarIdsocio } from './components/sbs/asignar-idsocio/asignar-idsocio';
import { Periodos } from './components/configuracion/periodos/periodos';
import { Movpasivos } from './components/vbcoop/movpasivos/movpasivos';
import { Movactivos } from './components/vbcoop/movactivos/movactivos';
import { Seguimiento } from './components/vbcoop/seguimiento/seguimiento';
import { SeguimientoHistorial } from './components/vbcoop/seguimiento-historial/seguimiento-historial';
import { CarteraPasivos } from './components/vbcoop/cartera-pasivos/cartera-pasivos';
import { CarteraPrestamos } from './components/vbcoop/cartera-prestamos/cartera-prestamos';
import { ObservacionesDpf } from './components/resultados/observaciones-dpf/observaciones-dpf';
import { ObservacionesAhorro } from './components/resultados/observaciones-ahorro/observaciones-ahorro';
import { ObservacionesPrestamo } from './components/resultados/observaciones-prestamo/observaciones-prestamo';
import { ObservacionesAportes } from './components/resultados/observaciones-aportes/observaciones-aportes';
import { ListaSeguimiento } from './components/general/lista-seguimiento/lista-seguimiento';
import { RegistroPago } from './components/vbcoop/registro-pago/registro-pago';
import { Cronograma } from './components/vbcoop/cronograma/cronograma';
import { HojaResumen } from './components/general/hoja-resumen/hoja-resumen';
import { TipoGastos } from './components/configuracion/tipo-gastos/tipo-gastos';
import { RegistroGastos } from './components/vbcoop/registro-gastos/registro-gastos';
import { EstadosFinancieros } from './components/sbs/estados-financieros/estados-financieros';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    {
        path: 'dashboard',
        component: Dashboard,
        children: [
            // Aquí irás metiendo las pantallas internas de tu visor más adelante
            { path: 'inicio', component: Inicio },
            { path: 'mapa', component: Mapa },

            { path: 'socios', component: Socios },
            { path: 'listaSeguimiento', component: ListaSeguimiento },
            { path: '', redirectTo: 'inicio', pathMatch: 'full' }
        ]
    },
    {
        path: 'sbs',
        component: Dashboard, // Usa el mismo componente base para mantener el sidebar/diseño
        children: [
            { path: 'aportaciones', component: Aportaciones },
            { path: 'ahorros', component: Ahorros },
            { path: 'dpfs', component: Dpfs },
            { path: 'creditos', component: Creditos },
            { path: 'asignar-id-socio', component: AsignarIdsocio },
            { path: 'estados-financieros', component: EstadosFinancieros },
            { path: '', redirectTo: 'inicio', pathMatch: 'full' } // Redirección interna por defecto
        ]
    },
    {
        path: 'resultados',
        component: Dashboard, // Usa el mismo componente base para mantener el sidebar/diseño
        children: [
            { path: 'carterapasivos', component: CarteraPasivos, data: { productoDefecto: 'TODOS' } },
            { path: 'carterapasivos/ahorros', component: CarteraPasivos, data: { productoDefecto: 'AHORRO' } },
            { path: 'carterapasivos/dpf', component: CarteraPasivos, data: { productoDefecto: 'DPF' } },
            { path: 'carterapasivos/aportes', component: CarteraPasivos, data: { productoDefecto: 'APORTE' } },
            { path: 'carteraprestamos', component: CarteraPrestamos },
            { path: 'observaciones-dpf', component: ObservacionesDpf },
            { path: 'observaciones-ahorros', component: ObservacionesAhorro },
            { path: 'observaciones-prestamos', component: ObservacionesPrestamo },
            { path: 'observaciones-aportes', component: ObservacionesAportes },
            { path: '', redirectTo: 'inicio', pathMatch: 'full' } // Redirección interna por defecto
        ]
    },
    {
        path: 'vbcoop',
        component: Dashboard, // Sigue heredando tu plantilla o sidebar maestro
        children: [
            // Aquí irás metiendo los componentes específicos de VBCOOP en el futuro
            // { path: 'reportes', component: ReportesVbcoop },
            // { path: 'configuracion', component: ConfigVbcoop },
            { path: 'movpasivos', component: Movpasivos, data: { productoDefecto: 'TODOS' } },
            { path: 'movpasivos/ahorros', component: Movpasivos, data: { productoDefecto: 'AHORRO' } },
            { path: 'movpasivos/aportes', component: Movpasivos, data: { productoDefecto: 'APORTE' } },
            { path: 'movpasivos/dpf', component: Movpasivos, data: { productoDefecto: 'DPF' } },
            { path: 'movactivos', component: Movactivos },
            { path: 'seguimiento-historial/:idsocio', component: SeguimientoHistorial },
            { path: 'hoja-resumen/:idsocio', component: HojaResumen },
            { path: 'seguimiento-nuevo/:idsocio', component: Seguimiento },
            { path: 'registro-pago', component: RegistroPago },
            { path: 'registro-gastos', component: RegistroGastos },
            { path: '', redirectTo: 'inicio', pathMatch: 'full' }
        ]
    },
    {
        path: 'configuracion',
        component: Dashboard, // Sigue heredando tu plantilla o sidebar maestro
        children: [
            { path: 'menus', component: Menus },
            { path: 'usuarios', component: Usuarios },
            { path: 'tipo-usuarios', component: TipoUsuarios },
            { path: 'permiso-pantallas', component: PermisoPantallas },
            { path: 'periodos', component: Periodos },
            { path: 'tipo-gastos', component: TipoGastos },
            { path: '', redirectTo: 'inicio', pathMatch: 'full' }
        ]
    },
    { path: '**', redirectTo: 'login' } // Si ponen cualquier ruta rara, al login
];
