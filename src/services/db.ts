// Mock Database Service using LocalStorage

export type LeadStatus = 'New Lead' | 'Contacted' | 'Requirement Collected' | 'Property Suggested' | 'Visit Scheduled' | 'Visit Completed' | 'Booked' | 'Lost';
export type LeadSource = 'WhatsApp' | 'Website forms' | 'Social media' | 'Phone calls' | 'Lead forms';

export interface Lead {
    id: string;
    name: string;
    phone: string;
    source: LeadSource;
    status: LeadStatus;
    assignedAgent: string;
    createdAt: string;
    lastActivityAt: string;
}

export interface Visit {
    id: string;
    leadId: string;
    property: string;
    visitDate: string;
    outcome: 'Pending' | 'Booked' | 'Considering' | 'Not Interested';
}

const AGENTS = ['Agent Alice', 'Agent Bob', 'Agent Charlie'];

// Helper to delay responses, mimicking network calls
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const getStorage = <T>(key: string, defaultValue: T): T => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
};

const setStorage = <T>(key: string, value: T) => {
    localStorage.setItem(key, JSON.stringify(value));
};

export const api = {
    // Leads
    getLeads: async (): Promise<Lead[]> => {
        await delay(300);
        return getStorage<Lead[]>('crm_leads', []);
    },

    addLead: async (leadData: Omit<Lead, 'id' | 'createdAt' | 'lastActivityAt' | 'assignedAgent' | 'status'>): Promise<Lead> => {
        await delay(500);
        const leads = getStorage<Lead[]>('crm_leads', []);

        // Auto-assignment (Round Robin)
        const lastAssignedIndex = leads.length > 0
            ? AGENTS.indexOf(leads[leads.length - 1].assignedAgent)
            : -1;
        const nextAgent = AGENTS[(lastAssignedIndex + 1) % AGENTS.length];

        const newLead: Lead = {
            ...leadData,
            id: crypto.randomUUID(),
            status: 'New Lead',
            assignedAgent: nextAgent,
            createdAt: new Date().toISOString(),
            lastActivityAt: new Date().toISOString(),
        };

        setStorage('crm_leads', [...leads, newLead]);
        return newLead;
    },

    updateLeadStatus: async (leadId: string, status: LeadStatus): Promise<Lead> => {
        await delay(300);
        const leads = getStorage<Lead[]>('crm_leads', []);
        const index = leads.findIndex(l => l.id === leadId);
        if (index === -1) throw new Error('Lead not found');

        leads[index] = {
            ...leads[index],
            status,
            lastActivityAt: new Date().toISOString()
        };
        setStorage('crm_leads', leads);
        return leads[index];
    },

    // Visits
    getVisits: async (): Promise<Visit[]> => {
        await delay(300);
        return getStorage<Visit[]>('crm_visits', []);
    },

    scheduleVisit: async (visitData: Omit<Visit, 'id' | 'outcome'>): Promise<Visit> => {
        await delay(400);
        const visits = getStorage<Visit[]>('crm_visits', []);
        const newVisit: Visit = {
            ...visitData,
            id: crypto.randomUUID(),
            outcome: 'Pending'
        };
        setStorage('crm_visits', [...visits, newVisit]);

        // Update lead status to Visit Scheduled automatically
        await api.updateLeadStatus(visitData.leadId, 'Visit Scheduled');

        return newVisit;
    },

    updateVisitOutcome: async (visitId: string, outcome: Visit['outcome']): Promise<Visit> => {
        await delay(300);
        const visits = getStorage<Visit[]>('crm_visits', []);
        const index = visits.findIndex(v => v.id === visitId);
        if (index === -1) throw new Error('Visit not found');

        visits[index].outcome = outcome;
        setStorage('crm_visits', visits);

        // Automatically update lead if booked
        if (outcome === 'Booked') {
            await api.updateLeadStatus(visits[index].leadId, 'Booked');
        } else if (outcome === 'Not Interested') {
            await api.updateLeadStatus(visits[index].leadId, 'Lost');
        } else {
            await api.updateLeadStatus(visits[index].leadId, 'Visit Completed');
        }

        return visits[index];
    },

    // Dashboard Stats
    getDashboardStats: async () => {
        await delay(300);
        const leads = getStorage<Lead[]>('crm_leads', []);
        const visits = getStorage<Visit[]>('crm_visits', []);

        const pipelineCounts = leads.reduce((acc, lead) => {
            acc[lead.status] = (acc[lead.status] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return {
            totalLeads: leads.length,
            pipelineCounts,
            visitsScheduled: visits.filter(v => v.outcome === 'Pending').length,
            bookingsConfirmed: visits.filter(v => v.outcome === 'Booked').length,
        };
    }
};
