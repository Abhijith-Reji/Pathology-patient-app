using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PathologyPatientViewer.Api.Models
{
    public class PatientDbContext : DbContext
    {
        public PatientDbContext() : base("name=PatientDbContext")
        {
            
        }

        public DbSet<Patient> Patients { get; set; }
    }
}