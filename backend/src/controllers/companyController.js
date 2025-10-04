import { Company } from '../models/Company.js';

export async function createCompany(req, res) {
  try {
    const body = req.body || {};
    if (!body.name || typeof body.name !== 'string') {
      return res.status(400).json({ message: 'name is required' });
    }
    const company = await Company.create({
      name: body.name,
      industry: body.industry || '',
      location: body.location || '',
      size: body.size || undefined,
      foundedYear: body.foundedYear || undefined,
      website: body.website || '',
      description: body.description || '',
    });
    res.status(201).json(company);
  } catch (err) {
    res.status(500).json({ message: 'something went wrong' });
  }
}

export async function getCompanies(req, res) {
  try {
    const filter = {};

    // simple field filters
    if (req.query.name) {
      filter.name = { $regex: String(req.query.name), $options: 'i' };
    }
    if (req.query.industry) {
      filter.industry = { $regex: String(req.query.industry), $options: 'i' };
    }
    if (req.query.location) {
      filter.location = { $regex: String(req.query.location), $options: 'i' };
    }

    // simple text search across a few fields
    const text = req.query.q || req.query.search;
    if (text) {
      const t = String(text);
      filter.$or = [
        { name: { $regex: t, $options: 'i' } },
        { industry: { $regex: t, $options: 'i' } },
        { location: { $regex: t, $options: 'i' } },
      ];
    }

    // no pagination/sort here to keep it very basic
    const companies = await Company.find(filter);
    res.json(companies);
  } catch (err) {
    res.status(500).json({ message: 'something went wrong' });
  }
}

export async function getCompanyById(req, res) {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.json(company);
  } catch (err) {
    res.status(500).json({ message: 'something went wrong' });
  }
}

export async function updateCompany(req, res) {
  try {
    const company = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.json(company);
  } catch (err) {
    res.status(500).json({ message: 'something went wrong' });
  }
}

export async function deleteCompany(req, res) {
  try {
    const company = await Company.findByIdAndDelete(req.params.id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: 'something went wrong' });
  }
}


