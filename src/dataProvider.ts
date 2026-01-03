import {
  fetchUtils,
  DataProvider,
  GetListParams,
  GetListResult,
  GetOneParams,
  GetOneResult,
  CreateParams,
  UpdateParams,
  UpdateResult,
  GetManyParams,
  GetManyResult,
  DeleteParams,
  DeleteResult,
  DeleteManyParams,
  DeleteManyResult,
  GetManyReferenceParams,
  GetManyReferenceResult,
  QueryFunctionContext,
  RaRecord,
  UpdateManyParams,
  UpdateManyResult,
} from 'react-admin';


const apiUrl = 'http://localhost:4000/api';

/* ================= TYPES ================= */

interface Car {
  carName: string;
  carNumber: string;
}

interface Customer {
  name?: string;
  phone?: string;
  cars?: Car[];
}

interface Bill {
  quantity?: number;
  totalAmount?: number;
}

interface Payment {
  method?: string;
  status?: string;
}

interface BaseRecord {
  _id: string;
  customerId?: Customer;
  bill?: Bill;
  price?: number;
  icon?: string;
  payment?: Payment;
  transactions?: unknown[];
}

interface ServiceRecord {
  _id: string;
  [key: string]: any;
}

interface MappedRecord extends BaseRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  carList: string;
  quantity: number;
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
  transactions: unknown[];
}

/* ================= HELPERS ================= */

const mapId = (record: BaseRecord): MappedRecord => ({
  ...record,
  id: record._id,
  customerName: record.customerId?.name || 'Unknown',
  customerPhone: record.customerId?.phone || '-',
  carList:
    record.customerId?.cars
      ?.map(c => `${c.carName} (${c.carNumber})`)
      .join(', ') || '-',
  quantity: record.bill?.quantity || 0,
  price: record.price,
  icon: record.icon,
  totalAmount: record.bill?.totalAmount || 0,
  paymentMethod: record.payment?.method || '-',
  paymentStatus: record.payment?.status || '-',
  transactions: record.transactions || [],
});

const mapService = (
  record: ServiceRecord
): ServiceRecord & { id: string } => ({
  ...record,
  id: record._id,
});

/* ================= HTTP CLIENT ================= */

const httpClient = (url: string, options: fetchUtils.Options = {}) => {
  return fetchUtils.fetchJson(url, options);
};


/* ================= DATA PROVIDER ================= */

const dataProvider: DataProvider = {
  /* ---------- GET LIST ---------- */
  getList: async (
    resource: string,
    _params: GetListParams
  ): Promise<GetListResult<any>> => {
    const { json } = await httpClient(`${apiUrl}/${resource}`);

    if (resource === 'service') {
      return {
        data: (json as ServiceRecord[]).map(mapService),
        total: json.length,
      };
    }

    return {
      data: (json as BaseRecord[]).map(mapId),
      total: json.length,
    };
  },

  /* ---------- GET ONE ---------- */
  getOne: async (
    resource: string,
    params: GetOneParams
  ): Promise<GetOneResult<any>> => {
    const { json } = await httpClient(
      `${apiUrl}/${resource}/${params.id}`
    );

    return resource === 'service'
      ? { data: mapService(json as ServiceRecord) }
      : { data: mapId(json as BaseRecord) };
  },

  /* ---------- CREATE ---------- */
create: async (resource: string, params: CreateParams) => {
  const url =
    resource === 'service'
      ? `${apiUrl}/service/create`
      : `${apiUrl}/${resource}`;

  const { json } = await httpClient(url, {
    method: 'POST',
    body: JSON.stringify(params.data),
  });

  return { data: { ...(json as any), id: json._id } };
},


  /* ---------- UPDATE ---------- */
update: async (
  resource: string,
  params: UpdateParams
): Promise<UpdateResult<any>> => {
  let url = '';

  // Determine URL based on resource
  if (resource === 'service') {
    url = `${apiUrl}/service/${params.id}`;
  } else if (resource === 'orders') {
    url = `${apiUrl}/orders/${params.id}`;
  } else if (resource === 'customers') {
    url = `${apiUrl}/customers/${params.id}`;
  } else {
    throw new Error(`Unknown resource: ${resource}`);
  }

  // Make PUT request
  const { json } = await httpClient(url, {
    method: 'PUT',
    body: JSON.stringify(params.data),
  });

  // Return correctly formatted data for React Admin
  if (resource === 'service') {
    return { data: { ...(json as any), id: json._id } };
  }

  // For orders and customers, backend already returns id, so just return
 return { data: { ...(json as any), id: json._id || params.id } };
},

  /* ---------- GET MANY ---------- */
  getMany: async (
    resource: string,
    params: GetManyParams
  ): Promise<GetManyResult<any>> => {
    const { json } = await httpClient(
      `${apiUrl}/${resource}?ids=${params.ids.join(',')}`
    );

    return resource === 'service'
      ? { data: (json as ServiceRecord[]).map(mapService) }
      : { data: (json as BaseRecord[]).map(mapId) };
  },

  /* ---------- DELETE ---------- */
  delete: async (
    resource: string,
    params: DeleteParams
  ): Promise<DeleteResult<any>> => {
    const { json } = await httpClient(
      `${apiUrl}/${resource}/${params.id}`,
      { method: 'DELETE' }
    );

    return resource === 'service'
      ? { data: mapService(json as ServiceRecord) }
      : { data: mapId(json as BaseRecord) };
  },
  getManyReference: function <RecordType extends RaRecord = any>(_resource: string, _params: GetManyReferenceParams & QueryFunctionContext): Promise<GetManyReferenceResult<RecordType>> {
    throw new Error('Function not implemented.');
  },
  updateMany: function <RecordType extends RaRecord = any>(_resource: string, _params: UpdateManyParams): Promise<UpdateManyResult<RecordType>> {
    throw new Error('Function not implemented.');
  },
  deleteMany: function <RecordType extends RaRecord = any>(_resource: string, _params: DeleteManyParams<RecordType>): Promise<DeleteManyResult<RecordType>> {
    throw new Error('Function not implemented.');
  }
};

export default dataProvider;
