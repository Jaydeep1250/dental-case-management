import { Router, Request, Response, NextFunction } from 'express';
import { CaseController } from '../controllers/case.controller';
import { authenticate } from '../middleware/auth';
import { createCaseValidation, updateCaseValidation } from '../validations/case.validation';
import { validate } from '../middleware/validate';

const router = Router();
const caseController = new CaseController();

router.use(authenticate);

/**
 * @swagger
 * /api/cases:
 *   post:
 *     tags: [Cases]
 *     summary: Create a new dental case
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCaseRequest'
 *     responses:
 *       201:
 *         description: Case created
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/DentalCase'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       401:
 *         description: Unauthorized
 */
router.post('/', createCaseValidation, validate, (req: Request, res: Response, next: NextFunction) =>
  caseController.create(req, res, next)
);

/**
 * @swagger
 * /api/cases:
 *   get:
 *     tags: [Cases]
 *     summary: List cases with pagination, search, filter, and sort
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 10, maximum: 100 }
 *         description: Items per page
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *         description: Search patient name or dentist name
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [NEW, IN_PROGRESS, COMPLETED] }
 *         description: Filter by case status
 *       - in: query
 *         name: sortBy
 *         schema: { type: string, enum: [dueDate, createdAt], default: createdAt }
 *       - in: query
 *         name: sortOrder
 *         schema: { type: string, enum: [asc, desc], default: desc }
 *     responses:
 *       200:
 *         description: Paginated list of cases
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/PaginatedCases'
 *       401:
 *         description: Unauthorized
 */
router.get('/', (req: Request, res: Response, next: NextFunction) => caseController.getAll(req, res, next));

/**
 * @swagger
 * /api/cases/{id}:
 *   get:
 *     tags: [Cases]
 *     summary: Get a single case by ID
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: MongoDB ObjectId of the case
 *     responses:
 *       200:
 *         description: Case details
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/DentalCase'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Case not found
 */
router.get('/:id', (req: Request, res: Response, next: NextFunction) => caseController.getById(req, res, next));

/**
 * @swagger
 * /api/cases/{id}:
 *   put:
 *     tags: [Cases]
 *     summary: Update a case (partial update supported)
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCaseRequest'
 *     responses:
 *       200:
 *         description: Case updated
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiSuccess'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/DentalCase'
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Case not found
 */
router.put('/:id', updateCaseValidation, validate, (req: Request, res: Response, next: NextFunction) =>
  caseController.update(req, res, next)
);

/**
 * @swagger
 * /api/cases/{id}:
 *   delete:
 *     tags: [Cases]
 *     summary: Delete a case permanently
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Case deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiSuccess'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Case not found
 */
router.delete('/:id', (req: Request, res: Response, next: NextFunction) => caseController.delete(req, res, next));

export default router;
