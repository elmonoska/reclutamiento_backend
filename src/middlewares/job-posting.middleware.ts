import { Response, NextFunction } from 'express';
import { TRequestWithJobPosting } from '../types/auth.type';
import JobPosting from '../models/job-posting.model';
import Logger from '../utils/logger.utils';
import { normalizeError, sendError } from '../helpers/response.helper';
import { USER_ROLES } from '../constants/auth.constants';

// valida que un usuario sea propietario de la publicacion o administrador para continuar
export async function authorizeJobPostingOwner(req: TRequestWithJobPosting, res: Response, next: NextFunction) {
    try {
        const id = Number(req.params.id);
        const jobPosting = await JobPosting.findByPk(id, { paranoid: false });
        if (!jobPosting) {
            return sendError(res, 404, 'Vacante no encontrada');
        }

        const isOwner = jobPosting.created_by === req.user!.id_user
        const isAdmin = req.user!.role!.name === USER_ROLES.ADMIN;
        if (!isOwner && !isAdmin) {
            return sendError(res, 403, 'No tienes permiso para realizar esta accion, no eres el propietario de la publicacion');
        }

        req.jobPosting = jobPosting;
        next();
    } catch (err) {
        Logger.error(`Ocurrio un error al validar permisos de la vacante: ${normalizeError(err)}`);
        return sendError(res, 500, 'Ocurrio un error al validar permisos de la vacante');
    }
}
