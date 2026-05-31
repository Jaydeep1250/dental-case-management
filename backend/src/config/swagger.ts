import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'DentalLab Pro API',
      version: '1.0.0',
      description:
        'REST API for the DentalLab Pro Case Management System. ' +
        'Authenticate via POST /api/auth/login to receive a Bearer token, ' +
        'then click **Authorize** and paste it in.',
      contact: { name: 'DentalLab Pro', email: 'support@dentallab.io' },
      license: { name: 'MIT' },
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Local dev server' },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Paste your access token here (without the "Bearer " prefix)',
        },
      },
      schemas: {
        AuthRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', format: 'email', example: 'jay@dentallab.io' },
            password: { type: 'string', minLength: 6, example: 'secret123' },
          },
        },
        RegisterRequest: {
          allOf: [
            { $ref: '#/components/schemas/AuthRequest' },
            {
              type: 'object',
              required: ['name'],
              properties: { name: { type: 'string', example: 'Jaydeep Kothiya' } },
            },
          ],
        },
        AuthResponse: {
          type: 'object',
          properties: {
            accessToken: { type: 'string', example: 'eyJhbGci...' },
            refreshToken: { type: 'string', example: 'a1b2c3d4...' },
            user: {
              type: 'object',
              properties: {
                id:    { type: 'string', example: '665f1a2b3c4d5e6f7a8b9c0d' },
                name:  { type: 'string', example: 'Jaydeep Kothiya' },
                email: { type: 'string', example: 'jay@dentallab.io' },
              },
            },
          },
        },
        DentalCase: {
          type: 'object',
          properties: {
            _id:              { type: 'string', example: '665f1a2b3c4d5e6f7a8b9c0d' },
            patientName:      { type: 'string', example: 'Arjun Kumar' },
            patientAge:       { type: 'integer', example: 34 },
            patientGender:    { type: 'string', enum: ['MALE', 'FEMALE', 'OTHER'], example: 'MALE' },
            dentistName:      { type: 'string', example: 'Dr. Mehta' },
            dentistClinic:    { type: 'string', example: 'Smile Clinic' },
            treatmentType:    { type: 'string', example: 'Crown' },
            status:           { type: 'string', enum: ['NEW', 'IN_PROGRESS', 'COMPLETED'], example: 'NEW' },
            impressionFileUrl:{ type: 'string', format: 'uri', nullable: true, example: 'https://example.com/file.stl' },
            dueDate:          { type: 'string', format: 'date-time', example: '2026-06-15T00:00:00.000Z' },
            notes:            { type: 'string', nullable: true, example: 'Upper left molar' },
            createdBy:        { type: 'string', example: '665f1a2b3c4d5e6f7a8b9c00' },
            createdAt:        { type: 'string', format: 'date-time' },
            updatedAt:        { type: 'string', format: 'date-time' },
          },
        },
        CreateCaseRequest: {
          type: 'object',
          required: ['patientName', 'patientAge', 'patientGender', 'dentistName', 'dentistClinic', 'treatmentType', 'dueDate'],
          properties: {
            patientName:       { type: 'string', example: 'Arjun Kumar' },
            patientAge:        { type: 'integer', minimum: 0, maximum: 150, example: 34 },
            patientGender:     { type: 'string', enum: ['MALE', 'FEMALE', 'OTHER'] },
            dentistName:       { type: 'string', example: 'Dr. Mehta' },
            dentistClinic:     { type: 'string', example: 'Smile Clinic' },
            treatmentType:     { type: 'string', example: 'Crown' },
            status:            { type: 'string', enum: ['NEW', 'IN_PROGRESS', 'COMPLETED'], default: 'NEW' },
            impressionFileUrl: { type: 'string', format: 'uri', nullable: true },
            dueDate:           { type: 'string', format: 'date', example: '2026-06-15' },
            notes:             { type: 'string', maxLength: 2000, nullable: true },
          },
        },
        PaginatedCases: {
          type: 'object',
          properties: {
            data: { type: 'array', items: { $ref: '#/components/schemas/DentalCase' } },
            pagination: {
              type: 'object',
              properties: {
                total:      { type: 'integer', example: 124 },
                page:       { type: 'integer', example: 1 },
                limit:      { type: 'integer', example: 10 },
                totalPages: { type: 'integer', example: 13 },
              },
            },
          },
        },
        DashboardStats: {
          type: 'object',
          properties: {
            totalCases:       { type: 'integer', example: 124 },
            newCases:         { type: 'integer', example: 38 },
            inProgressCases:  { type: 'integer', example: 51 },
            completedCases:   { type: 'integer', example: 35 },
          },
        },
        ApiSuccess: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Success' },
            data:    { type: 'object' },
          },
        },
        ApiError: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Validation failed' },
            errors:  { type: 'array', items: { type: 'object', properties: { field: { type: 'string' }, message: { type: 'string' } } } },
          },
        },
      },
    },
    security: [],
    tags: [
      { name: 'Auth',      description: 'Authentication — register, login, token refresh, logout' },
      { name: 'Cases',     description: 'Dental case management (CRUD + pagination)' },
      { name: 'Dashboard', description: 'Aggregated statistics' },
      { name: 'Health',    description: 'Server health check' },
    ],
  },
  apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJSDoc(options);
