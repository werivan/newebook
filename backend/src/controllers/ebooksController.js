const ebooksService = require("../services/ebooksService");

async function listEbooks(req, res, next) {
  try {
    const ebooks = await ebooksService.listEbooks(req.user.id);
    return res.json(ebooks);
  } catch (err) {
    return next(err);
  }
}

async function getLatestVersion(req, res, next) {
  try {
    const { id } = req.params;
    const json = await ebooksService.getLatestVersion(req.user.id, id);
    return res.json(json);
  } catch (err) {
    return next(err);
  }
}

module.exports = { listEbooks, getLatestVersion };
