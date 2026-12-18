using PathologyPatientViewer.Api.Models;
using System;
using System.Data.Entity;
using System.Data.SqlTypes;
using System.Linq;
using System.Threading.Tasks;
using System.Web.Http;
using System.Web.Routing;

namespace PathologyPatientViewer.Api.Controllers
{
    [RoutePrefix("api/patients")]
    public class PatientController : ApiController
    {
        [HttpPost]
        [Route("")]
        public async Task<IHttpActionResult> Register(RegisterPatientRequest request)
        {
            if(request == null)
            {
                return BadRequest("Send the patient details in the request body.");
            }
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var dob = request.DateOfBirth;
            if(dob < SqlDateTime.MinValue.Value ||
                dob > DateTime.Today)
            {
                return BadRequest("Enter a valid date of birth that is not in future.");
            }

            var patient = new Patient
            {
                FirstName =  request.FirstName,
                LastName = request.LastName,
                DateOfBirth = dob,
            };

            using ( var db = new PatientDbContext())
            {
                db.Patients.Add(patient);
                await db.SaveChangesAsync();
            }

            return CreatedAtRoute("GetPatient", new { id = patient.PatientId }, patient);
        }

        [HttpGet]
        [Route("{id:int}", Name ="GetPatient")]
        public async Task<IHttpActionResult> GetPatient(int id)
        {
            using(var db =  new PatientDbContext())
            {
                var patient = await db.Patients
                    .AsNoTracking()
                    .SingleOrDefaultAsync(p => p.PatientId == id);
                if(patient == null)
                {
                    return NotFound();
                }

                return Ok(patient);
            }
        }

        [HttpGet]
        [Route("")]
        public IHttpActionResult GetPatients()
        {
            using(var db =  new PatientDbContext())
            {
                var patients = db.Patients
                                .AsNoTracking()
                                .OrderByDescending(p => p.PatientId)
                                .Take(50)
                                .ToList();

                return Ok(patients);
            }
        }
    }
}