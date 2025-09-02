define(['../crypto/certificate/Signer', './Config', './Message', './MessageData', './Key', './Verification'], function(Signer, Config, Message, MessageData, Key, Verification) {
  /**
   * SuiteScript pgp module
   * The N/pgp module enables secure messaging, file encryption, and document signing. Based on OpenPGP encryption standards.
   *
   * @module N/pgp
   * @suiteScriptVersion 2.x
   *
   */
  var pgp = function() { };

  /**
   * Method used to create a new pgp.Config object.
   * @param {Object} options
   * @param {boolean} options.allowInsecureDecryptionWithSigningKeys Enables decryption that is not secured with signing keys.
   * @param {boolean} options.allowMessagesWithoutIntegrityProtection Allows messages without integrity protection.
   * @param {boolean} options.useRelaxedSignatureParsing Allows relaxed signature parsing.
   * @returns {Config}
   * @since 2022.2
   */
  pgp.prototype.createConfig = function(options) { };

  /**
   * Method used to create a new pgp.MessageData object.
   * @param {Object} options
   * @param {string} options.content Content of the message
   * @param {string} options.filename File name if the message represents a file, empty string otherwise
   * @param {Date} options.date Date of the message or modification date of the file.
   * @param {string} options.format Literal data packet type.
   * @returns {MessageData}
   * @throws {SuiteScriptError} MISSING_REQD_ARGUMENT If options or mandatory parameter are undefined.
   * @since 2022.2
   */
  pgp.prototype.createMessageDate = function(options) { };

  /**
   * Method used to create a certificate.Signer object for signing plain strings.
   * @param {Object} options
   * @param {Key} options.key The pgp key.
   * @param {string} options.algorithm The hash algorithm
   * @returns {Signer}
   * @throws {SuiteScriptError} MISSING_REQD_ARGUMENT If options or mandatory parameter are undefined.
   * @throws {SuiteScriptError} UNSUPPORTED_COMBINATION_OF_KEY_AND_HASH_ALGORITHMS The given key's encryption algorithm is not compatible with the given hash algorithm.
   * @throws {SuiteScriptError} PGP_NO_SIGNING_KEY_FOUND_IN_KEY_PARAM_1 No valid signing (sub)keys are found in the given key.
   * @since 2022.2
   */
  pgp.prototype.createSigner = function(options) { };

  /**
   * Method used to create an empty verification object.
   * @returns {Verification}
   * @since 2022.2
   */
  pgp.prototype.createVerification = function() { };

  /**
   * Method used to load key contents that are securely stored in a secret.
   * @param {Object} options
   * @param {string} secret Secret that contains a PGP key in ASCII armored format.
   * @param {string} password Secret that contains a password to unlock the key.
   * @returns {Key}
   * @throws {SuiteScriptError} MISSING_REQD_ARGUMENT If options or mandatory parameter are undefined.
   * @throws {SuiteScriptError} REFERENCED_SECRET_IS_NOT_AVAILABLE The secret/password parameter references a non-existing secret or you lack permission.
   * @throws {SuiteScriptError} PGP_NONSTANDARD_KEY_DOES_NOT_COMPLY_WITH_PGP_KEY_FORMAT Parsing of the key fails.
   * @throws {SuiteScriptError} PGP_YOU_CANNOT_PROVIDE_PASSWORD_FOR_A_PUBLIC_KEY You provide a password, but the key is public.
   * @throws {SuiteScriptError} PGP_INVALID_KEY_PASSWORD You provide a password, but it is wrong or the private key is not password protected.
   * @throws {SuiteScriptError} PGP_THIS_KEY_IS_PASSWORD_PROTECTED You do not provide any password, but the private key is password protected.
   * @since 2022.2
   */
  pgp.prototype.loadKeyFromSecret = function(options) { };

  /**
   * Parses and existing PGP key.
   * @param {Object} options
   * @param {string} options.value ASCII armored key.
   * @param {string} options.password Password to unlock the key.
   * @returns {Key}
   * @throws {SuiteScriptError} MISSING_REQD_ARGUMENT If options or mandatory parameter are undefined.
   * @throws {SuiteScriptError} PGP_NONSTANDARD_KEY_DOES_NOT_COMPLY_WITH_PGP_KEY_FORMAT Parsing of the key fails.
   * @throws {SuiteScriptError} PGP_YOU_CANNOT_PROVIDE_PASSWORD_FOR_A_PUBLIC_KEY You provide a password, but the key is public.
   * @throws {SuiteScriptError} PGP_INVALID_KEY_PASSWORD You provide a password, but it is wrong or the private key is not password protected.
   * @throws {SuiteScriptError} PGP_THIS_KEY_IS_PASSWORD_PROTECTED You do not provide any password, but the private key is password protected.
   * @since 2022.2
   */
  pgp.prototype.parseKey = function(options) { };

  /**
   * Parses a PGP message
   * @param {Object} options
   * @param {string} options.value ASCII armored representation of the message.
   * @returns {Message}
   * @throws {SuiteScriptError} MISSING_REQD_ARGUMENT If options or mandatory parameter are undefined.
   * @since 2022.2
   */
  pgp.prototype.parseMessage = function(options) { };

  /**
   * Holds the string values for supported compression algorithms.
   * @enum {string}
   * @readonly
   */
  function pgpCompressionAlg() {
    this.ZLIB = 'ZLIB';
  }

  pgp.prototype.CompressionAlgorithm = new pgpCompressionAlg();

  /**
   * Holds the string values for the supported formats.
   * @enum {string}
   * @readonly
   */
  function pgpFormat() {
    this.UTF8 = 'UTF8';
    this.BINARY = 'BINARY';
  }

  pgp.prototype.Format = new pgpFormat();

  /**
   * @exports N/pgp
   * @namespace pgp
   */
  return new pgp();
})
