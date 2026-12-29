/**
 * Placement & TPO Portal - Mock API Service Layer
 */

const delay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

export const apiService = {
  async getDrives() {
    await delay();
    const saved = localStorage.getItem('sc_all_drives');
    if (saved) return JSON.parse(saved);
    return [];
  },

  async createDrive(driveData) {
    await delay(600);
    const drives = await this.getDrives();
    const newDrive = { 
      id: Date.now(), 
      ...driveData, 
      rounds: [
        { name: "TPO Verification & Shortlisting", type: "verification", status: "Pending Review" },
        { name: "Online Assessment", type: "test", status: "Locked" },
        { name: "Technical Interview", type: "interview", status: "Locked" }
      ]
    };
    const updated = [newDrive, ...drives];
    localStorage.setItem('sc_all_drives', JSON.stringify(updated));
    return { success: true, data: updated };
  },

  async submitApplication(applicationData) {
    await delay(500);
    const saved = localStorage.getItem('sc_applied_jobs');
    const applied = saved ? JSON.parse(saved) : [];
    
    if (applied.some(j => j.id === applicationData.id)) {
      throw new Error("You have already applied for this company drive.");
    }

    const updated = [...applied, { ...applicationData, appliedAt: new Date().toLocaleDateString(), status: 'Pending TPO Shortlisting' }];
    localStorage.setItem('sc_applied_jobs', JSON.stringify(updated));
    return { success: true, data: updated };
  },

  async updateApplicationStatus(jobId, newStatus, roundUpdates) {
    await delay(400);
    const saved = localStorage.getItem('sc_applied_jobs');
    const applied = saved ? JSON.parse(saved) : [];

    const updated = applied.map(job => {
      if (job.id === jobId) {
        return { ...job, status: newStatus, rounds: roundUpdates };
      }
      return job;
    });

    localStorage.setItem('sc_applied_jobs', JSON.stringify(updated));
    return { success: true, data: updated };
  }
};