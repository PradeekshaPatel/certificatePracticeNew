import React, { useState, useEffect } from 'react'
import axios from 'axios'

function CertificationsList() {
  const [certifications, setCertifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    q: '',
    type: '',
    status: ''
  })
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    pages: 0
  })

  useEffect(() => {
    fetchCertifications()
  }, [filters, pagination.page])

  const fetchCertifications = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: pagination.page,
        limit: 20,
        ...filters
      })
      
      const response = await axios.get(`/api/certifications/admin/all?${params}`)
      setCertifications(response.data.items)
      setPagination(prev => ({
        ...prev,
        total: response.data.total,
        pages: response.data.pages
      }))
    } catch (error) {
      console.error('Failed to fetch certifications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handleStatusChange = async (id, status) => {
    try {
      await axios.patch(`/api/certifications/admin/${id}/status`, { status })
      fetchCertifications()
    } catch (error) {
      console.error('Failed to update status:', error)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString()
  }

  const getStatusBadge = (status) => {
    const classes = `status-badge status-${status}`
    return <span className={classes}>{status}</span>
  }

  if (loading) {
    return <div className="loading">Loading certifications...</div>
  }

  return (
    <div className="container">
      <h1>All Certifications</h1>
      
      <div className="filters">
        <input
          type="text"
          placeholder="Search certifications..."
          value={filters.q}
          onChange={(e) => handleFilterChange('q', e.target.value)}
        />
        <select
          value={filters.type}
          onChange={(e) => handleFilterChange('type', e.target.value)}
        >
          <option value="">All Types</option>
          <option value="Technical">Technical</option>
          <option value="Professional">Professional</option>
          <option value="Industry">Industry</option>
          <option value="Other">Other</option>
        </select>
        <select
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Certification</th>
              <th>Organization</th>
              <th>Type</th>
              <th>Completion Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {certifications.map((cert) => (
              <tr key={cert._id}>
                <td>{cert.employeeId}</td>
                <td>{cert.certificationName}</td>
                <td>{cert.issuingOrganization}</td>
                <td>{cert.certificationType}</td>
                <td>{formatDate(cert.dateOfCompletion)}</td>
                <td>{getStatusBadge(cert.status)}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      className="btn btn-success"
                      onClick={() => handleStatusChange(cert._id, 'approved')}
                      disabled={cert.status === 'approved'}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleStatusChange(cert._id, 'rejected')}
                      disabled={cert.status === 'rejected'}
                    >
                      Reject
                    </button>
                    <button
                      className="btn btn-warning"
                      onClick={() => handleStatusChange(cert._id, 'pending')}
                      disabled={cert.status === 'pending'}
                    >
                      Reset
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination.pages > 1 && (
        <div className="pagination">
          <button
            disabled={pagination.page === 1}
            onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
          >
            Previous
          </button>
          <span>Page {pagination.page} of {pagination.pages}</span>
          <button
            disabled={pagination.page === pagination.pages}
            onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default CertificationsList


